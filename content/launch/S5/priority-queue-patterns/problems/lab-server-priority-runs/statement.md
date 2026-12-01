The robotics club of a college in Bhopal has one old server for training its models. Members send jobs to it all day. Job `i` (jobs are numbered from 1 to `n`) arrives at time `a[i]`, needs `d[i]` minutes on the server, and has a priority `p[i]`: **a bigger number is more urgent**.

The server runs **one job at a time**, and once a job starts it runs to the end; nothing can stop it. Whenever the server is free, it looks at the jobs that **have already arrived and not run yet**, and starts the best one:

1. the one with the **highest priority**;
2. among equal priorities, the one that **arrived earliest**;
3. among those, the one with the **smaller number**.

A job that arrives at the exact moment the server becomes free is already there and can be chosen. If no job is waiting, the server **sits idle until the next job arrives**. At time 0 the server is free.

A job's **waiting time** is the time between its arrival and its start.

**Print the order in which the jobs run, and the total waiting time of all jobs.**

The jobs are listed in no particular order. Write the function `runOrder(a, d, p)` (in Python and C: `run_order`), which gives both.

The total waiting time can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
