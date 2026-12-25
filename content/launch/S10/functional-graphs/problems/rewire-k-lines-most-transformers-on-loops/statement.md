The board has `n` transformers. Each transformer `i` has exactly one outgoing signal line, to transformer `to[i]`.

A transformer is **safe** if a signal that leaves it comes back to it after one or more lines, that is, if it lies on a loop. A line from a transformer to itself is a loop of one.

Before the inspection you may **rewire at most `k` lines**. Rewiring the line of transformer `i` means changing `to[i]` to any transformer you like, including `i`.

**What is the largest possible number of safe transformers after the rewiring?**

Write the function `mostOnLoops(n, k, to)` (in Python and C: `most_on_loops`) that returns this number.
