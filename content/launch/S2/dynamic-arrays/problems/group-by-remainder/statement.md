You get `n` jersey numbers in arrival order. Split them into `k` groups (teams) and print who is in each.

A number `x` joins **team `x % k`**: the remainder when `x` is divided by `k`. So the teams are numbered `0, 1, ..., k - 1`. Inside a team, the numbers stay in arrival order.

Write the function `groupByRemainder(v, k)`. It gets the jersey numbers in arrival order and `k`. It returns **`k` new lists**: list `r` has the jersey numbers of team `r`, in arrival order.

Print one line per team, from team 0 to team `k - 1`: the team number, a colon, and then its jersey numbers.

- Jersey numbers are 0 or more, so `x % k` is always between 0 and `k - 1`.
- **Every team gets a line**, even an empty one. An empty team `r` prints `r: -`.
