**For each question `(l, r, a, b)`, find the total tonnes dug from sections `l` to `r` during hours `a` to `b`**, all ends included. There are `n` sections `1` to `n`, each dug at its own **rate** in tonnes per hour, all `0` at first.

Work runs `t` hours. At the start of hour `i` command `i`, `(l, r, v)`, sets the rate of each section `l, l+1, ..., r` to `v`, replacing the old rate. Other sections keep theirs. A rate stays until a later command changes it, and already counts in hour `i`.

The `q` questions come after the work.

Write `coalDug(n, commands, questions)` (in Python and C: `coal_dug`) that returns the answers in order.
