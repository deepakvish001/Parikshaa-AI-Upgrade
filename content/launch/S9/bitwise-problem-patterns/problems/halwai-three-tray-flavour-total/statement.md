**Add up `(a | b) & c` over all `n × n × n` choices of one number from each of three arrays `A`, `B` and `C`, and give the total modulo `1000000007`.**

Each tray holds `n` sweets, and every sweet has a **flavour number**, where bit `k` is 1 when the sweet has flavour `k`. A box takes one sweet from each tray, and its score is `(a | b) & c`.

Two sweets with the same flavour number are still different sweets.

Write the function `flavourTotal(n, a, b, c)` (in Python and C: `flavour_total`) that returns this remainder.
