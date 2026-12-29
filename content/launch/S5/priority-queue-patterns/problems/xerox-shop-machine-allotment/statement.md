A shop has `m` machines numbered `1` to `m`. Job `j` arrives at minute `s[j]` and needs `d[j]` minutes on one machine. The jobs in the input are **not** sorted by minute.

- Jobs are served by **arrival minute**; same minute: **smaller job number** first.
- If machines are free at its arrival minute, a job takes the **free one with the smallest number**.
- If all are busy, it **waits** for the machine that frees **first** (same minute: smaller number) and starts then.

A machine free at minute `x` can start a job at minute `x`, and a started job runs to the end.

**For each day, print the total waiting time (start − arrival) of all jobs, the minute the last job ends, and the machine that printed the most jobs** (tie: smallest number).

There are `t` days. Write the function `runShop(m, s, d)` (in Python and C: `run_shop`) for one day. With `10^5` jobs and `10^5` machines, looking at every machine for every job is too slow. The total waiting time can pass `2147483647`: use 64-bit integers.
