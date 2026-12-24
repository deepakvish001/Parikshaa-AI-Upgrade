A bookbinder keeps `n` thread spools in a row, numbered `1` to `n` from left to right. The numbers are under the spools, so she has to lift a spool to read it. Over a month, spool number `i` is asked for `freq[i]` times.

To find number `x`, she lifts any spool she likes. If it is not `x`, she knows whether `x` is to its left or to its right, and lifts another spool on that side. Each lift is one **look**, and the lift that finds `x` counts too. She fixes her plan once: which spool to lift first, and which one next after each result.

Her hands get tired, so **no number may need more than `h` looks**.

**Find the smallest total number of looks for the whole month. If no plan keeps the limit, the answer is `-1`.**

Write the function `fewestLooks(freq, h)` (in Python and C: `fewest_looks`) that returns it.
