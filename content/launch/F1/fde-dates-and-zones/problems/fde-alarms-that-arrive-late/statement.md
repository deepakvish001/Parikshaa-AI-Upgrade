Work out how wrong each crane's clock is, and give the real time of every alarm.

A crane rental company collects overload alarms. One of them "arrived four minutes before it was made", because the cranes' clocks are wrong. Your server's clock is right.

**Write `mend_times(alarms, limit)`.** Each alarm is a dict: `id`, `crane`, `made` (time on the crane's clock) and `arrived` (time on your server). Times look like `2026-05-04 23:58:10`, in UTC.

These facts are sure:

- Each clock is wrong by its own fixed amount, slow or fast, the same for the whole file.
- An alarm never arrives before it was really made. Without signal it waits, sometimes for hours.
- Every crane has **at least one** alarm that arrived in the same second in which it was made. Nobody knows which one.

**Return a dict:**

- `slow`: for every crane, by how many seconds its clock is behind; below zero if it is fast.
- `times`: the real time at which each alarm was made, in the order of the file and in the same form.
- `late`: the `id`s of the alarms that waited **more than** `limit` seconds, in the order of the file.
