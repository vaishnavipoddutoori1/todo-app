let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task.text;

        // ✔ mark complete
        span.onclick = function () {
            toggleTask(index);
        };

        if (task.done) {
            span.classList.add("completed");
        }

        // ❌ delete button
        let delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.onclick = function () {
            deleteTask(index);
        };

        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });

    // save to local storage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // 🔥 empty message
    document.getElementById("emptyMsg").style.display =
        tasks.length === 0 ? "block" : "none";

    // 🔥 task counter
    document.getElementById("taskCount").innerText =
        `Total: ${tasks.length} | Completed: ${tasks.filter(t => t.done).length}`;
}

// ➕ add task
function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        alert("Enter a task first!");
        return;
    }

    tasks.push({ text: text, done: false });
    input.value = "";
    renderTasks();
}

// ✔ toggle complete
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    renderTasks();
}

// ❌ delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// 🗑️ clear all
function clearAll() {
    if (confirm("Delete all tasks?")) {
        tasks = [];
        renderTasks();
    }
}

// ⌨️ Enter key support
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// initial render
renderTasks();