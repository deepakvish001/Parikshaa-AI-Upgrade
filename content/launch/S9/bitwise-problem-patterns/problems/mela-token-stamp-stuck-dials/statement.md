A token stamp at a mela has `L` dials in a row, and each dial prints one binary digit of a token number. The left dial is the highest bit. Some dials are **stuck** at `0`, some are stuck at `1`, and the rest can be set to either digit. You get this as a string `p` of length `L` made of `0`, `1` and `?` (the free dials).

A number can be stamped when its `L`-digit binary form (leading zeros allowed) matches `p`.

A visitor asks for a lucky number of at least `x`. **For each of the `q` visitors, find the smallest number that can be stamped and is not below `x`, or say `-1` if there is none.**

Write the function `firstTokens(p, q, x)` (in Python and C: `first_tokens`) that returns the `q` answers in order.
