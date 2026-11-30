Every evening the boys of Shanti Nagar play gully cricket in the lane behind the dairy. The lane is narrow, so the rules are special. On each ball the batter scores **1 run** or **2 runs** (running between the bricks), or **4 runs** when the ball hits the wall of the far house. There are no 3s and no 6s, and in this problem we only look at balls that score.

Ritesh needs exactly `n` more runs to win. He wonders in how many different orders the runs can come. The order matters: `1, 2` (first a single, then a double) and `2, 1` are two different orders. For example, 4 runs can come as `1, 1, 1, 1` or `1, 1, 2` or `1, 2, 1` or `2, 1, 1` or `2, 2` or `4`: 6 orders.

You get `t` targets. **For each `n`, print the number of orders of shots (each shot 1, 2 or 4 runs) that add up to exactly `n`.** If `n` is `0`, Ritesh has already won and there is exactly 1 order: play no more balls.

Write it as a recursive function `ways(n)`:

- if `n` is below 0, the last shot went past the target: return `0`;
- if `n` is 0, the runs add up exactly: return `1`;
- otherwise the first ball is a 1, a 2 or a 4, and the answer is `ways(n - 1) + ways(n - 2) + ways(n - 4)`.

The limits are small on purpose: this plain recursion is fast enough. In the editorial you will count its calls.
