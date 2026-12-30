**Write a class `Scheduler` that gives due jobs to workers, though workers may crash, freeze or answer late.**

The program makes one `Scheduler(jobs, lease, pause, tries)` for a milk union. `jobs` is a list of tuples `(name, at, every, after)`:

- Run 1 is due at time `at`. If `every` is above 0, each next run is due `every` seconds after the **due time** of the run before it. If `every` is 0, there is only run 1; once done, the job is never claimed again.
- `after` lists names of jobs that come earlier in `jobs` and have the same `every` as this job. Run k may start only when each of them has **done** its own run k.

A job's **present run** is its first run that is not done.

`claim(now)`: a worker asks for work. Return `(name, number)`, or `None` if no job can start. `number` is 1 for the first claim given out, then 2, 3, ... over all jobs. A job can start when:

- its present run is due (due time at most `now`) and `after` allows it;
- no claim of it is **alive**. A claim given at time `t` is alive while it is not answered and `now` is less than `t + lease`;
- its present run was claimed fewer than `tries` times. A claim nobody answered counts too;
- after a reported failure of this run at time `f`, `now` is at least `f + pause`. A claim that ran out needs no pause.

Of several, take the one with the earliest due time; among equals, the first in the list.

`finish(now, number, ok)`: the worker with this claim answers. Only numbers you gave out come, each at most once. Return

- `"late"` if the claim is no longer alive, even if nobody claimed the job since. Nothing changes.
- `"done"` if `ok` is true.
- `"retry"` if `ok` is false and the run was claimed fewer than `tries` times.
- `"stopped"` otherwise.

If the last allowed claim of a run is not `"done"` either, the job stays at that run forever.

`now` is in seconds and never goes back.

**In Java, C++ and JavaScript.**

- `jobs` is a list of `Job` in Java and C++ and an array of objects in JavaScript, each with `name`, `at`, `every` and `after`.
- Java and C++: `claim` returns a `Claim` with `name` and `number`, or `null` (Java) or `nullopt` (C++) when no job can start.
- JavaScript: `claim` returns `{ name, number }` or `null`.
