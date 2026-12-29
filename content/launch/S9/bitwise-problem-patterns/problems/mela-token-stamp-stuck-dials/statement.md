**For each of the `q` values `x`, find the smallest number that matches the bit pattern `p` and is not below `x`, or `-1` if there is none.**

`p` is a string of length `L` made of `0`, `1` and `?`. The left character is the highest bit. `0` and `1` are fixed bits, and `?` can be either digit. A number matches when its `L`-digit binary form (leading zeros allowed) fits `p`.

Write the function `firstTokens(p, q, x)` (in Python and C: `first_tokens`) that returns the `q` answers in order.
