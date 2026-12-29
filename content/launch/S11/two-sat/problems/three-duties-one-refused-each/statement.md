There are `n` stage hands, and each takes exactly one duty: `L`, `S` or `C`. Any number of people may share a duty. Person `i` never takes the duty `blocked[i]`. There are `m` demands `a b k` about two different people:

- `k = 1`: `a` and `b` must get the **same** duty;
- `k = 0`: `a` and `b` must get **different** duties.

**Give every person a duty so that all refusals and demands are respected.** Return the duties as a string of length `n`. Any valid string is accepted. If it cannot be done, return an empty string (the program prints `NO`).

Write the function `dutyPlan(n, blocked, rules)` (in Python and C: `duty_plan`).
