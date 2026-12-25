A post office gives every customer a token number `x = 1, 2, 3, ...`. A token is served at the window whose number is the **sum of the digits** of `x`.

One day the tokens are renumbered: token `x` becomes `x + K`. A token is called **lucky** if its window does not change, that is, the digit sum of `x + K` equals the digit sum of `x`.

**For the given `K`, find the `M`-th smallest lucky token (the old number `x`).** If there is no `M`-th lucky token, the answer is `-1`. When it exists, it is smaller than `10^17`. There are `t` independent questions.

Write the function `mthToken(k, m)` (in Python and C: `mth_token`).
