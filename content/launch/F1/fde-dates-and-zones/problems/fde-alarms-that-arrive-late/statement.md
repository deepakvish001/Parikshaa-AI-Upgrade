A crane rental company collects overload alarms from its cranes. Each alarm carries `made`, the time on the crane's own clock, and `arrived`, the time on your server. The safety officer complains: "One alarm arrived four minutes before it was made!"

Nobody has set the cranes' clocks for months. Each one is wrong by its own fixed amount, slow or fast, and stays wrong by the same amount for the whole file. Your server's clock is right. Two more facts are sure:

- An alarm never arrives before it was really made. In a tunnel it waits, sometimes for hours, until there is signal.
- Every crane in the file has **at least one** alarm that arrived in the same second in which it was made. Nobody knows which one.

**Write `mend_times(alarms, limit)`.** Each alarm is a dict: `id`, `crane`, `made` and `arrived`, both times like `2026-05-04 23:58:10` in UTC. Return a dict with

- `slow`: for every crane, by how many seconds its clock is behind the right time, a number below zero if the clock is fast;
- `times`: the real time at which each alarm was made, in the order of the file and in the same form;
- `late`: the `id`s of the alarms that waited **more than** `limit` seconds, in the order of the file.
