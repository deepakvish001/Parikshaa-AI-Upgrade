A forest camp has `n` elephants, and **exactly one** of them is sick. The vet has `m` ready-made sample trays. Tray `j` mixes the samples of a fixed set of elephants. One test puts one kit into one tray:

- if the sick elephant is in the tray, the result is **positive** and that kit is **used up**;
- otherwise the result is **negative** and the kit can be used again.

The vet has `K` kits. A test can only be started while at least one kit is left. After every result the vet may choose the next tray freely. A tray can be tested more than once.

**Find the smallest number of tests that always names the sick elephant, whichever one it is, or `-1` if no way of testing can always do it.**

Write the function `fewestTests(n, trays, K)` (in Python and C: `fewest_tests`). Each tray is an integer whose bit `i` is set when elephant `i + 1` is in it. Return the answer.
