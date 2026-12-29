**Rebuild a club's sign-up from small parts, so that one failing part does not harm the rest.**

The starter's `SignUp.join` does all by itself: fixed rules, its own list of members, the extra steps and the audit. When one step fails, everything stops.

Given are `Form` (`name`, `age`, `plan`) and three interfaces:

- `Rule`: `problem(form)` returns a word, or an empty text when all is well.
- `Step`: `name()`, and `run(number, form)`, which **may throw**.
- `Audit`: `write(line)`, which **may throw** too.

What they throw is Python `RuntimeError`, Java `RuntimeException`, C++ `runtime_error`, JavaScript `Error`. Write:

- `NameRule(least)`: the problem is `short` when the name has fewer than `least` characters.
- `AgeRule(least, most)`: `young` under `least`, `old` over `most`.
- `MemberBook()`: `has(name)`; `add(form)` keeps the member and returns the number 1, 2, 3, …; `count()`.
- `SignUp(book, audit)` with `addRule(rule)`, `addStep(step)`, `join(form)` and `retry()`.

`join(form)` works in this order:

1. Ask **every** rule, in the order of adding, and collect the problems. If the book has the name, `taken` comes last.
2. With problems, the audit gets `refuse asha short young`, and `join` returns `refused short young`. Nothing else happens.
3. Otherwise add the member to the book. The audit gets `join asha 1`.
4. Run every step, in the order of adding. When one throws, the audit gets `late mail asha` at once, the step waits for a retry, and the next step runs.
5. Return `member 1`, or `member 1 late mail gift` with the names of the failed steps.

`retry()` runs this desk's waiting steps once more, in the order in which they failed, with the same number and form. For one that works the audit gets `done mail asha`, and it no longer waits. One that throws keeps its place, and nothing is written. Return how many worked.

When the audit throws, that line is lost and all else goes on as usual.

Two desks, `gate` and `web`, are two `SignUp` objects with **one book and one audit** between them. Rules, steps and waiting work belong to each desk.

In Python the methods are `add_rule` and `add_step`.
