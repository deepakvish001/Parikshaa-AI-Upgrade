A forest track is a ring with `n` posts, numbered `0` to `n - 1`. After post `n - 1` comes post `0` again. A patrol elephant starts at post `0`. It has a **stride** `s`: each time it walks exactly `s` posts forward and stops there. It goes on for ever.

The rangers want to leave salt at post `x`. **For how many strides `s` from `1` to `L` does the elephant stop at post `x` at least once?** The start counts as a stop, and `s` may be larger than `n`.

You are given `n` once and then `q` questions `(x, L)`. Write the function `countStrides(n, questions)` (in Python and C: `count_strides`) that returns one answer for each question.
