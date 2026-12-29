Simulate one platform fed by two sorted lists of arrivals, and report the waiting.

A main-line train keeps the platform busy `a` minutes, a branch-line train `b` minutes. Each list of arrival minutes is **already sorted**.

- Trains use the platform in arrival order.
- In the **same minute, the main line goes first**; same-line trains keep list order.
- A train arriving while it is busy **waits** and moves in the minute it is free; arriving exactly then does not wait.

Waiting time = minute it moves in minus minute it arrived.

**Print how many trains wait (more than 0) and the total waiting time.**

For example, `a = 3`, `b = 2`, main `1 4 9`, branch `2 4`: order main 1, branch 2, main 4, branch 4, main 9, moving in at 1, 4, 6, 9 and 11, so four wait, 2 + 2 + 5 + 2 = 11 minutes.

Write `platformWaits(mainTimes, branchTimes, a, b)` (in Python and C: `platform_waits`). Walk both lists with one pointer each, like merge in merge sort; one list can be empty. The total can be `5 · 10^13`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
