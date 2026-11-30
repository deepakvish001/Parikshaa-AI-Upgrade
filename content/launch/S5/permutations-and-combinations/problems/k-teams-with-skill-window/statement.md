Mishra sir coaches cricket at a school in Lucknow. For the friendly match against the neighbouring school, both coaches agreed on a fair rule: each side sends **exactly** `k` players, and the total of their skill points must be **at least** `L` and **at most** `R`. Mishra sir has `n` players, and player `i` has `s_i` skill points.

**How many different teams of exactly `k` players have a skill total from `L` to `R`?**

- The order of players in a team does not matter: a team is a set of `k` players.
- Players are **different people**, even if two have the same skill points. Two teams are different if they differ in at least one player.
- A total equal to `L` or to `R` is allowed.
- If no team fits, the answer is `0`.

Write a recursive function `countTeams(a, pre, start, need, total, low, high)` (in Python: `count_teams`; in C: `count_teams(start, need, total, low, high)` with `a` and `pre` global) that works on the **sorted** skills `a`, with prefix sums `pre[i] = a[0] + … + a[i − 1]`:

- `need` more players must be picked from `a[start..]`, and `total` is the sum of the players picked so far;
- the base case is `need = 0`: count 1 if `low ≤ total ≤ high`, else 0;
- **too few:** if fewer than `need` players are left, return 0;
- **too weak:** if even the `need` strongest players left (the last `need` of the sorted list) cannot lift `total` to `low`, return 0;
- otherwise loop `i` from `start` to `n − need` and pick `a[i]`, but **too strong:** as soon as even the `need` weakest players from `i` on (`a[i] … a[i + need − 1]`) push the total above `high`, stop the loop.

There are up to 40 players, so up to `C(40, 8) ≈ 77` million teams. The tests promise that the search above makes at most 300000 calls: a search with these checks is fast, and one that builds every team is not.
