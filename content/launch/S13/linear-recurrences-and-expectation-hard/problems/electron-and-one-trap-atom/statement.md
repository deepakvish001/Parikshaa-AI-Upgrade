A thin crystal is a row of `n` atoms, numbered `1` to `n`. An electron sits on atom `s`. It moves in **hops**, and one hop changes its place by at most `b` atoms.

From atom `i` it hops to place `i + d`, for every `d` from `-b` to `b` except `0`, with probability `w[i][d]` divided by the sum of all `2b` weights of atom `i`, whatever happened before. If the place `i + d` is below `1` or above `n`, the electron has left the crystal and the experiment ends.

Now the chemist wants to replace one atom by a **trap**. If the electron reaches the trap, it stays there and the experiment ends too. If the electron already sits on the trap at the start, no hop happens at all.

**For every atom `i` from `1` to `n`, find the expected number of hops until the experiment ends when exactly atom `i` is the trap, modulo `998244353`.** Each `i` is a separate question. The hop out of the crystal or into the trap counts as well. The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests this inverse exists.

Write the function `hopsWithTrap(n, b, s, w)` (in Python and C: `hops_with_trap`) that returns the `n` numbers.
