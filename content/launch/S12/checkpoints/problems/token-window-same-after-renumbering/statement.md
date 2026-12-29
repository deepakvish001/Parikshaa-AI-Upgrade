**For a given `K`, find the `M`-th smallest lucky token `x`. If there is no `M`-th lucky token, the answer is `-1`.**

- Tokens are numbered `x = 1, 2, 3, ...`. A token is served at the window whose number is the **sum of the digits** of `x`.
- The tokens are renumbered: token `x` becomes `x + K`.
- A token is **lucky** if its window does not change: the digit sum of `x + K` equals the digit sum of `x`.
- When the `M`-th lucky token exists, it is smaller than `10^17`.
- There are `t` independent questions.

Write the function `mthToken(k, m)` (in Python and C: `mth_token`).
