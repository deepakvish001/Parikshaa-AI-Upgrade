A village water tank is at joint `1`. The pipes form a tree of `n` joints: every other joint `i` is joined to an earlier joint `p` (`p < i`) by a pipe of length `len_i` metres.

You may open taps at **at most `k` joints**. Water then fills every pipe on the way from the tank to each opened joint. A pipe filled for two taps is counted only once.

**Find the largest total length of pipe that can be filled.**

Write the function `longestWet(n, k, parent, len)` (in Python and C: `longest_wet`) that returns this length.
