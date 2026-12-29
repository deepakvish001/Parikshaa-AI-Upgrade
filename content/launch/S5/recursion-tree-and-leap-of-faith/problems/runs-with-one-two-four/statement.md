Each scoring ball is worth **1**, **2** or **4 runs** (no 3s or 6s). **For each of `t` targets `n`, print the number of orders of shots that add up to exactly `n`.** Order matters: `1, 2` and `2, 1` are different. If `n` is `0` there is exactly 1 order.

For example, 4 runs come as `1, 1, 1, 1`, `1, 1, 2`, `1, 2, 1`, `2, 1, 1`, `2, 2` or `4`: 6 orders.

Write it as a recursive function `ways(n)`:

- if `n` is below 0, the last shot went past the target: return `0`;
- if `n` is 0, return `1`;
- otherwise the first ball is a 1, a 2 or a 4, and you return `ways(n - 1) + ways(n - 2) + ways(n - 4)`.

The limits are small on purpose, so this plain recursion is fast enough. In the editorial you will count its calls.
