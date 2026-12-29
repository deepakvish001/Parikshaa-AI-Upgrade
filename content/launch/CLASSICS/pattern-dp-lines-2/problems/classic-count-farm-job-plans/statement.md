Count the sets of jobs that fit the workers you have and earn enough money. There are `g` workers for this week and a list of `n` jobs.

Job `i` needs `needs[i]` workers for the whole week and earns `earns[i]` thousand rupees. A worker can be on only one job, and each job is either taken fully, once, or left.

A **plan** is a set of jobs. **Count the plans that need at most `g` workers in total and earn at least `p` thousand rupees in total.** Two plans are different if they contain different job numbers. Give the count modulo `1000000007`.

Write the function `countPlans(n, g, p, needs, earns)` (in Python and C: `count_plans`) that returns this number.
