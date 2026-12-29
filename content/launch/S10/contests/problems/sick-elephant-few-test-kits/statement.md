Find how many tests are always enough to name the one sick elephant.

- `n` elephants, **exactly one** sick. There are `m` sample trays. Tray `j` mixes a fixed set of elephants.
- One test puts one kit into one tray. If the sick elephant is in it, the result is **positive** and the kit is **used up**. Otherwise it is **negative** and the kit can be used again.
- You have `K` kits. A test needs at least one kit left.
- After every result you may choose the next tray freely. A tray may be tested more than once.

**Find the smallest number of tests that always names the sick elephant, whichever it is, or `-1` if no way of testing can.**

Write the function `fewestTests(n, trays, K)` (in Python and C: `fewest_tests`). Each tray is an integer whose bit `i` is set when elephant `i + 1` is in it. Return the answer.
