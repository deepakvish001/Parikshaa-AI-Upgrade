Strike off lines of a ledger whenever the latest lines add up to exactly 0.

Each line is an amount, positive or negative. Every time a new line is written, if it, together with some lines just above it that are still on the page, **adds up to exactly 0**, all those lines are **struck off** and never counted again. If several such runs add to 0, strike off the shortest one.

For example, after `50 20 -20`, the lines `20 -20` are struck off and only `50` is left.

There are `n` amounts in writing order. **Print how many strike-offs happen, how many lines are left, and the amounts of those lines, oldest first.** If no line is left, print only the first line.

Write `strikeOff(a)` (in Python and C: `strike_off`). There can be `10^5` lines and a sum can reach `10^{10}`: use 64-bit integers (`long long` in C++ and C, `long` in Java). Adding up from the bottom after every line is too slow.
