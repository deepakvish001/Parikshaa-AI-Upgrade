You are given the jobs cooked on one gas stove in a day. Print how many minutes the stove burned, and how many times it had to be lit.

A job is two numbers `l` and `r`: the stove burns from minute `l` up to minute `r`. It burns during minute `l`, and the job is over the moment minute `r` starts. So a job from 20 to 25 burns for `25 - 20 = 5` minutes.

Two jobs at the same time still burn the stove only once. If one job ends at minute 20 and the next starts at minute 20, the flame never goes off: it is one burn, not two.

A **burn** is a stretch of time with the flame on from start to end.

**For each register, print the total minutes and the number of burns.** The jobs are in no order, and the same job can be written twice.

Write the function `stoveReport(jobs)` (in Python and C: `stove_report`) that returns both numbers for one register. There is always at least one job, so there is always at least one burn.
