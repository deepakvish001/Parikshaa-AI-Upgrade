Rampur Junction is a small station with **one platform**. Trains come from two lines: the **main line** and the **branch line**. The station master Mr. Dubey keeps two lists of today's arrival minutes, one per line. Each list is **already sorted**, earliest first.

A main-line train keeps the platform busy for `a` minutes. A branch-line train keeps it busy for `b` minutes. The platform takes one train at a time:

- trains use the platform in the order they arrive;
- if a main-line train and a branch-line train arrive in the **same minute, the main-line train goes first**; trains of the same line keep the order of their list;
- if a train arrives while the platform is busy, it **waits** at the signal, and it moves in at the very minute the platform is free;
- a train that arrives exactly at the minute the platform becomes free does **not** wait.

The waiting time of a train is the minute it moves in minus the minute it arrived. **Print how many trains wait (a waiting time of more than 0), and the total of all the waiting times.**

For example, with `a = 3`, `b = 2`, the main line at minutes `1 4 9` and the branch line at `2 4`: the trains go in the order main 1, branch 2, main 4, branch 4, main 9. They move in at 1, 4, 6, 9 and 11, so four trains wait, for 2 + 2 + 5 + 2 = 11 minutes.

Write a function `platformWaits(mainTimes, branchTimes, a, b)` (in Python and C: `platform_waits`) that returns both numbers. The lists are sorted, so you do not need to sort anything: walk both lists with one pointer each, the way the merge step of merge sort does. One of the lists can be empty.

The total waiting time can be about `5 · 10^13`, so use a 64-bit number for it (`long long` in C++ and C, `long` in Java).
