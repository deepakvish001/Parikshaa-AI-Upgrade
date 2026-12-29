**Give a list of at most `n` presses that makes exactly the string `s`, or say that it cannot be done.** You do not need the fewest presses. Any valid list is accepted.

- A banner is a row of `n` squares, numbered `1` to `n`, and starts blank.
- A block is exactly `k` squares wide. In one **press** it is dipped in one colour and stamps squares `p, p+1, ..., p+k-1`. It must lie fully on the banner.
- The new colour covers whatever was there.
- In the end square `i` has colour `s[i]` (a small English letter), and no square stays blank.

Write the function `pressPlan(n, k, s)` (in Python and C: `press_plan`) that returns the presses in order.
