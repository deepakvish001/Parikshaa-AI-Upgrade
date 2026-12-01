Before the semester exams, the xerox shop outside the college gate in Indore is full all day. Sameer bhaiya, who runs it, has `m` photocopy machines, numbered `1` to `m`. Students bring print jobs: job `j` arrives at minute `s[j]` and keeps one machine busy for `d[j]` minutes.

Sameer bhaiya is strict about the order:

- Jobs are served in order of their **arrival minute**. If two jobs arrive in the same minute, the one with the **smaller job number** goes first. (The jobs in the input are **not** sorted by minute.)
- When it is a job's turn, if one or more machines are free at its arrival minute, it takes the **free machine with the smallest number**.
- If every machine is busy, the job **waits** for the machine that becomes free **first** (if several become free in the same minute, the one with the smaller number), and starts at that minute.

A machine that becomes free at minute `x` can start a new job at minute `x`. Once a job starts, it runs to the end on its machine.

**For each day, print three numbers: the total waiting time of all jobs, the minute the last job ends, and the machine that printed the most jobs.** The waiting time of a job is its start minute minus its arrival minute. If several machines printed the same, largest number of jobs, print the smallest machine number.

There are `t` days (test cases). Write the function `runShop(m, s, d)` (in Python and C: `run_shop`) that returns the three numbers for one day. With up to `10^5` jobs and `10^5` machines, looking at every machine for every job is too slow. The total waiting time can pass `2147483647`, so use 64-bit integers.
