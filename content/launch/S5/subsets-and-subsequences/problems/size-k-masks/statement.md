`n` students are numbered `0` to `n − 1`. A team is a **mask** whose bit `i` is `1` when student `i` is in (bit `0` is worth `1`, bit `i` is `2^i`). With 3 students, mask `5` is `101`: students `0` and `2`. Masks go from `0` to `2^n − 1`.

**Print every team of exactly `k` students, from the smallest mask to the largest: the mask in decimal, then the names from bit `0` upward. Then print the number of teams** (it is `C(n, k)`).

Write `countBits(mask, n)`, the number of bits `0` to `n − 1` that are `1`, and `teamLine(mask, names)`, the line for one mask (in Python and C: `count_bits` and `team_line`). Loop over every mask from `0` to `2^n − 1`, the last included.
