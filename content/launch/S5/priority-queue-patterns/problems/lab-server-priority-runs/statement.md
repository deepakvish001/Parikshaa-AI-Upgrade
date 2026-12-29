Jobs are numbered 1 to `n`. Job `i` arrives at time `a[i]`, needs `d[i]` minutes and has priority `p[i]` (**bigger is more urgent**). At time 0 the server is free. It runs **one job at a time** to the end.

Whenever it is free, it starts the best of the jobs **already arrived and not yet run**:

1. **highest priority**;
2. then **earliest arrival**;
3. then **smaller number**.

A job arriving exactly when the server becomes free can be chosen. If none is waiting, the server **idles until the next arrival**. A job's **waiting time** is start minus arrival.

**Print the order in which the jobs run, and the total waiting time.** The jobs are in no particular order.

Write the function `runOrder(a, d, p)` (in Python and C: `run_order`), which gives both. The total waiting time can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
