A district has `n` post offices, numbered `1` to `n`. Each office `i` has one rule: `to[i]`. If `to[i]` is `0`, a letter that reaches the office is **delivered** there. Otherwise the office forwards the letter to office `to[i]`. An office may even forward to itself.

One letter is posted at every office. Some letters are delivered in the end, and some go round and round forever.

**Find how many letters are delivered, and the largest number of forwards made by a delivered letter.** If no letter is delivered, the answer is `0 0`.

Write the function `deliveredLetters(n, to)` (in Python and C: `delivered_letters`).
