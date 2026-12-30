**Write a function `handle` that answers one request at one server of a tiffin app, and never begins a step for which the time is not enough.**

The servers call each other, and all of them run your `handle(server, left)`. `left` is the time the caller gives, in whole milliseconds, counted from the moment `handle` starts. Return `True` if all steps were finished in time, else `False`.

What `server` offers:

- `server.steps` is the list of steps, to be done in order. A step is a pair: `("work", need)` or `("call", name)`.
- `server.now()` is the time on this server's own clock. **The clocks of the servers do not agree**, but all run equally fast.
- `server.work(need)` does work planned for `need` ms. On a slow server it takes longer.
- `server.call(name, given)` sends a request to another server and returns what `handle` returned there. The way there takes `server.hop` ms, the way back too.

Before each step work out `rest`: `left` minus the time that has passed here since `handle` started.

- **Work:** begin it only if `need` is not more than `rest`; equal is fine.
- **Call:** `given` is `rest` − 2 × `server.hop`. Make the call only if `given` is at least 1.
- If a step may not begin, or a call returns `False`, return `False` at once and do no more steps.

After the last step return `True` if `rest` is 0 or more. A slow step can use up more than `rest`; then the answer is `False`.

**In Java, C++ and JavaScript.**

- Java: a step is a `Step`: `step.kind()` is `"work"` or `"call"`. A work step has `step.need()`, a call step has `step.name()`. Compare the kind with `equals`. The function `handle` belongs to `Handler`.
- C++: a step is a `Step`: `step.kind` is `"work"` or `"call"`. A work step has `step.need`, a call step has `step.name`.
- JavaScript: a step is an array, `["work", need]` or `["call", name]`.
