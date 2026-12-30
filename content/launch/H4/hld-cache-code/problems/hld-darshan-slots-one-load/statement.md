**Write a class `SlotDesk` that tells pilgrims how many darshan slots are free on a day, and asks the slow database only once for all who wait for the same day.**

The program makes one `SlotDesk(start, keep)`. `start(day)` is a function: it sends a question, called a **load**, to the database and returns the load's number at once; the answer comes later. `now` is in whole seconds and never goes back.

- `ask(now, caller, day)` returns the number of free slots if the desk may use a kept one. Otherwise it returns `None` and the caller waits: for the day's **open** load if there is one, else for a new load that you start.
- `loaded(now, load, slots)` is called once for each answered load. `slots` is a number, maybe 0, or `None` if the load failed. Return the callers who wait for this load, in the order they asked.
- `booked(now, day)` says that somebody has just booked on this day, so older numbers are wrong now.

Rules:

- A load is open from its start until it is answered or its day is booked, whichever is first.
- If a load is answered with a number while it is open, at second `t`, that number is kept for the day. It may be used while `now < t + keep`, and only until the day is booked.
- If the day was booked while the load was on its way, its callers still get its answer, but the number is not kept and nobody new joins this load.
- A failure is not kept, and you start no new load for its callers. The next `ask` starts one.

**In Java, C++ and JavaScript.**

- `None`, returned by `ask` or given as `slots`, is `null` in Java (type `Integer`) and JavaScript, and `nullopt` in C++ (type `optional<int>`).
- Java: `start` comes as a `Starter`; `starter.start(day)` starts a load. In C++ and JavaScript it is a function, `start(day)`.
- `loaded` returns a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript.
