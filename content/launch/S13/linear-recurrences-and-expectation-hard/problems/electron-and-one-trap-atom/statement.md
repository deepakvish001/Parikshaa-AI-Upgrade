**For every atom `i` from `1` to `n`, find the expected number of hops until the experiment ends when atom `i` is a trap, modulo `998244353`.**

An electron starts on atom `s` in a row of atoms `1` to `n`. From atom `i` it hops to `i + d`, for every `d` from `-b` to `b` except `0`, with probability `w[i][d]` divided by the sum of all `2b` weights of atom `i`, independent of the past.

- If `i + d` is below `1` or above `n`, it has left and the experiment ends.
- On reaching the trap it stays, and the experiment ends. If `s` is the trap, there are no hops.

Each `i` is a separate question. The last hop, out or into the trap, counts.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `hopsWithTrap(n, b, s, w)` (in Python and C: `hops_with_trap`) that returns the `n` numbers.
