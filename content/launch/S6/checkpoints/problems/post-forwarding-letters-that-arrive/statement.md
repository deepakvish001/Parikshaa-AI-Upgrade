**Find how many letters are delivered, and the largest number of forwards made by a delivered letter.**

- There are `n` post offices, numbered `1` to `n`. Each office `i` has one rule, `to[i]`.
- If `to[i]` is `0`, a letter that reaches the office is **delivered** there. Otherwise it is forwarded to office `to[i]`. An office may forward to itself.
- One letter is posted at every office. Some letters go round forever.

If no letter is delivered, the answer is `0 0`.

Write `deliveredLetters(n, to)` (in Python and C: `delivered_letters`).
