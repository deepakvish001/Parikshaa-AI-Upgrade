For each fund, return its total growth over $d$ days, accurate even when it is tiny.

Each day a fund's money becomes `(1 + g)` times what it was, where the **gain** `g` is that day's share: `g = 0.02` is 2 percent more, `g = -0.02` is 2 percent less. Some gains are as small as `1e-12` (0.000000000001). A float holds about 16 digits, so such gains are easy to lose.

$$G = (1 + g_1) \cdot (1 + g_2) \cdots (1 + g_d) - 1$$

Here $g_j$ is the gain of day $j$, and $G$ is the share by which the money grew in all.

**Write `total_growth(gains)`.** `gains` is a 2-D float array with `n` rows (funds) and `d` columns (days).

**Return a 1-D array with the `n` values of $G$.** At least 9 leading digits of every answer must be right, **also when the answer is tiny**. Do not change the input.

The surrounding program reads the cases and prints the results.
