Rewire at most `k` lines so that as many transformers as possible lie on loops.

- `n` transformers. Transformer `i` has exactly one outgoing line, to `to[i]`.
- A transformer is **safe** if a signal leaving it comes back to it, that is, it lies on a loop. A line to itself is a loop of one.
- Rewiring the line of `i` means changing `to[i]` to any transformer, including `i`.

**Find the largest possible number of safe transformers after the rewiring.**

Write the function `mostOnLoops(n, k, to)` (in Python and C: `most_on_loops`) that returns this number.
