Sunrise Public School is sending a team to the district quiz. Class 8 has `n` students, numbered `0` to `n − 1`, and the team must have exactly `k` of them. Mr Iyer wants to see **every possible team** before he chooses.

He writes each team as a **mask**: a number whose bit `i` is `1` when student `i` is in the team. Bit `0` is the lowest bit, worth `1`; bit `i` is worth `2^i`. For example, with 3 students the mask `5` is `101` in binary: bits `0` and `2` are set, so the team is students `0` and `2`. The masks go from `0` (nobody) to `2^n − 1` (everybody).

**Print every team of exactly `k` students, from the smallest mask to the largest. On each line print the mask in decimal, then the names of its students from bit `0` upward. Then print the number of teams.** The number of teams is always `C(n, k)`.

Write two functions: `countBits(mask, n)` returns how many of the bits `0` to `n − 1` of `mask` are `1`, and `teamLine(mask, names)` returns the line for one mask (in Python and C: `count_bits` and `team_line`). The main part loops over every mask from `0` to `2^n − 1`, the last one included.
