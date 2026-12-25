Salma prints banners for the mela. A banner is a row of `n` squares, numbered `1` to `n`, and it starts blank. Her wooden block is exactly `k` squares wide. In one **press** she dips it in one colour and stamps squares `p, p+1, ..., p+k-1`. The block must lie fully on the banner. The new colour covers whatever was there.

The finished banner must match the string `s`: square `i` has colour `s[i]` (a small English letter), and no square stays blank.

**Give a list of at most `n` presses that makes exactly this banner, or say that it cannot be done.** You do not need the fewest presses. Any valid list is accepted.

Write the function `pressPlan(n, k, s)` (in Python and C: `press_plan`) that returns the presses in order.
