A drama troupe has `n` stage hands. For the next show each of them must take exactly one duty: `L` (lights), `S` (sound) or `C` (curtain). Any number of people may share a duty.

Every person refuses exactly one duty: person `i` never takes the duty `blocked[i]`.

There are also `m` demands. A demand `a b k` is about two different people:

- `k = 1`: `a` and `b` must get the **same** duty;
- `k = 0`: `a` and `b` must get **different** duties.

**Give every person a duty so that all refusals and all demands are respected.** Return the duties as a string of length `n`. Any valid string is accepted. If it cannot be done, return an empty string (the program prints `NO`).

Write the function `dutyPlan(n, blocked, rules)` (in Python and C: `duty_plan`).
