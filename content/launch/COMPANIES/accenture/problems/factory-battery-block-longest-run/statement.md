A workshop has a plan for the next `n` hours. Running the machines in hour `i` needs `use[i]` units of power. The workshop wants one **unbroken run of hours**, as long as possible.

Power comes from a generator that can give at most `budget` units over the whole run. There is also one charged battery. It can be switched on **once**: it then carries the full load for `k` hours in a row, all inside the run, and those hours take nothing from the generator. You choose when to switch it on. If the run is shorter than `k` hours, the battery covers all of it.

**Find the largest number of hours the run can have, and the first hour of such a run.** Hours are numbered from 1. If several runs have the largest length, take the one that starts earliest.

Write the function `longestRun(n, k, budget, use)` (in Python and C: `longest_run`) that returns the length and the first hour.
