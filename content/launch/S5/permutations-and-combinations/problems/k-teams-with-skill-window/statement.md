There are `n` players, and player `i` has `s_i` skill points (`s_1 … s_n`). **Count the teams of exactly `k` players whose total skill is from `L` to `R`** (both ends allowed). Order does not matter, and players are different people even with equal points. If no team fits, print `0`.

Write a recursive function `countTeams(a, pre, start, need, total, low, high)` (in Python: `count_teams`; in C: `count_teams(start, need, total, low, high)` with `a` and `pre` global) on the **sorted** skills `a`, with prefix sums `pre[i] = a[0] + … + a[i − 1]`:

- `need` more players must come from `a[start..]`; `total` is the sum so far;
- if `need = 0`: count 1 if `low ≤ total ≤ high`, else 0;
- **too few:** if fewer than `need` players are left, return 0;
- **too weak:** if even the `need` strongest left (the last `need` of the list) cannot lift `total` to `low`, return 0;
- otherwise loop `i` from `start` to `n − need` and pick `a[i]`, but **too strong:** once even the `need` weakest from `i` on (`a[i] … a[i + need − 1]`) push the total above `high`, stop the loop.

There are up to 40 players, so up to `C(40, 8) ≈ 77` million teams. This search makes at most 300000 calls; building every team is too slow.
