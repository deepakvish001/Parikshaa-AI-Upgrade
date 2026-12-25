A coal face has `n` sections in a row, numbered `1` to `n`. Every section is dug at its own **rate**, in tonnes per hour. In the beginning all rates are `0`.

The work runs for `t` hours. At the start of hour `i` the foreman gives command `i`, `(l, r, v)`: from now on the rate of each of the sections `l, l+1, ..., r` is `v`. The old rate of these sections no longer counts. The other sections keep their rates. A rate stays until a later command changes it, and it already counts in hour `i` itself.

After the work, the manager asks `q` questions `(l, r, a, b)`: **how many tonnes of coal were dug in total from the sections `l` to `r` during the hours `a` to `b`?** Both ends are included in both ranges.

Write the function `coalDug(n, commands, questions)` (in Python and C: `coal_dug`) that returns the answers in order.
