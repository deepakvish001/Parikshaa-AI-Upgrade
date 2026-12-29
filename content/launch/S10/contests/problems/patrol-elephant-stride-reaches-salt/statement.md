For each question, count the step sizes that make a walker on a ring stop at post `x`.

- A ring has `n` posts, numbered `0` to `n - 1`. After post `n - 1` comes post `0`.
- The walker starts at post `0` with a **stride** `s`: each time it walks exactly `s` posts forward and stops. It goes on for ever.

**For how many strides `s` from `1` to `L` does it stop at post `x` at least once?** The start counts as a stop, and `s` may be larger than `n`.

You are given `n` once and then `q` questions `(x, L)`. Write the function `countStrides(n, questions)` (in Python and C: `count_strides`) that returns one answer for each question.
