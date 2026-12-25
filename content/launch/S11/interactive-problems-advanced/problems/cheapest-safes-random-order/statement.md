A detective finds `m` safes in a row, numbered `1` to `m`. Safe `i` has a secret strength `s`, from `1` to `10^9`. It opens for every test current of `s` or more, and stays shut below `s`.

`ask(i, c)` sends current `c` into safe `i` and returns true if the safe opens.

**Return the numbers of the `k` weakest safes, weakest first.** Of two safes with the same strength, the one with the smaller number counts as weaker.

You may call `ask` at most `m + 40000` times; one more call ends the program with `Too many questions`. Finding the exact strength of every safe needs far more calls than that.

Write the function `cheapestSafes(m, k)` (in Python and C: `cheapest_safes`).
