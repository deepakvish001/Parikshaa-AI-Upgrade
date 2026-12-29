Find the longest unbroken run of hours whose power fits a budget, when one block of `k` hours is free. Hour `i` needs `use[i]` units, and there are `n` hours.

A generator gives at most `budget` units over the whole run. One battery can be switched on **once**: it carries the full load for `k` hours in a row, all inside the run, and those hours take nothing from the generator. You choose when. If the run is shorter than `k` hours, the battery covers all of it.

**Find the largest number of hours the run can have, and the first hour of such a run.** Hours are numbered from 1. If several runs have the largest length, take the one that starts earliest.

Write the function `longestRun(n, k, budget, use)` (in Python and C: `longest_run`) that returns the length and the first hour.
