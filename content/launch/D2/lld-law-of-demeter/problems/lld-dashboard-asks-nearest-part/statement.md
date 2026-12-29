**Clean up the project dashboard**, so that it can watch any piece of work and asks only that piece for its numbers.

In your editor the dashboard goes from project to team to member to task and adds everything up itself. Now teams also hold vendors, who show no tasks, and people want to watch a single team or member too.

The interface `Part` is given: `openTasks()`, `hoursLeft()` and `lastDay()`. All three count open tasks only; with none open, each is `0`.

These four are `Part`s:

- `Task(hours, day)`: open while it has hours left; `day` is its last day. `work(hours)` takes hours off, never below `0`.
- `Member()` and `Team()` start empty. `add(part)` puts any `Part` in. They answer for all their parts: the sum of open tasks, the sum of hours, the **latest** last day.
- `Project(reserve)` is like a team, but `hoursLeft()` is `reserve` hours more while something in it is open.

`Dashboard()`:

- `watch(name, part)` puts a `Part` on the board and returns true; false, with no change, if the name is there already.
- `line(name)` returns `<name> <open> open <hours> h day <day>`, `<name> done` when nothing is open, `unknown` for a name not watched.
- `busiest()` returns the watched name with the most hours left, the one watched first when equal, `-` when no watched part has hours left.

Answers are about **now**: parts and work may still come after `add` and `watch`. A part inside two teams counts in both. The program has its own `Part`, `Vendor`.

In Python the names are `open_tasks`, `hours_left` and `last_day`.
