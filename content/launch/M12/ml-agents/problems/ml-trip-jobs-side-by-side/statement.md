Schedule dependent jobs on a limited number of phone lines, longest chain first.

There are `n` jobs, numbered from 0 (search trains, find a hotel, book, pay). Job $i$ takes `mins[i]` minutes. A row `a, b` of `needs` says that job `b` cannot start before job `a` has ended. There are `lines` phone lines, and each running job holds one line until it ends.

The **tail** of a job is the time of the longest chain of jobs that starts with it, its own time included:

$$\text{tail}(a) = \text{mins}(a) + \max_{b \text{ needs } a} \text{tail}(b)$$

The largest value is taken as 0 when no job needs `a`.

Start at minute 0 and do this at every minute:

1. All jobs that end at this minute end. Their lines are free, and the jobs that waited only for them are ready.
2. While a line is free and a job is ready, start the ready job with the **largest tail**. Equal tails: the smaller job number first.

**Write `plan_jobs(mins, needs, lines)`.** Return `(start, finish, chain)`: an integer array with the start minute of each job, the minute when the last job ends, and the largest tail of all jobs.

Sometimes jobs wait for each other in a circle. Then some jobs can never start, whatever the number of lines. In that case nothing is started; return `(stuck, -1, -1)`, where `stuck` holds the numbers of **all** jobs that can never start, in rising order.

Do not change the inputs. There can be 20,000 jobs in one long chain.
