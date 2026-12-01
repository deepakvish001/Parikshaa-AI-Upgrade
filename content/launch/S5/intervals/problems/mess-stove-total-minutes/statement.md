The hostel mess in Nagpur has one big gas stove. Every day the cooks write their jobs in a register: dal, rice, sabzi, chai. A job is two numbers `l` and `r`. It means the stove burns from minute `l` up to minute `r`: it burns during minute `l`, and the job is over at the moment minute `r` starts. So a job from 20 to 25 burns for `25 - 20 = 5` minutes.

Two cooks can use the stove at the same time; it still burns only once. If one job ends at minute 20 and the next one starts at minute 20, the flame never goes off: it is one burn, not two.

Ramesh bhaiya, the mess manager, wants two numbers for each day's register:

- the **total minutes** the stove was burning;
- the **number of burns**: how many times the stove had to be lit. A burn is a stretch of time with the flame on from start to end.

**For each register, print the total minutes and the number of burns.** The jobs are not in any order, and the same job can be written twice.

Write the function `stoveReport(jobs)` (in Python and C: `stove_report`) that returns both numbers for one register. There is always at least one job, so there is always at least one burn.
