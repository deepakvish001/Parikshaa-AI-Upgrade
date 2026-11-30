It is sports day, and Sunita ma'am must split `n` students into `k` teams for the relay. She wants a rule that needs no thinking on the ground, so she uses the jersey numbers.

A student with jersey number `x` joins **team `x % k`**: the remainder when `x` is divided by `k`. So the teams are numbered `0, 1, ..., k - 1`. Inside a team, students stand in the order they arrived.

**Who is in each team?**

Write the function `groupByRemainder(v, k)`. It gets the jersey numbers in arrival order and `k`. It returns **`k` new lists**: list `r` has the jersey numbers of team `r`, in arrival order.

Print one line per team, from team 0 to team `k - 1`: the team number, a colon, and then its jersey numbers.

- Jersey numbers are 0 or more, so `x % k` is always between 0 and `k - 1`.
- **Every team gets a line**, even an empty one. An empty team `r` prints `r: -`.
