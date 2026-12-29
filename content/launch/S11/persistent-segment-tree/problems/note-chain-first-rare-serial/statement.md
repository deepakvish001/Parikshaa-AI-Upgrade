`n` notes form a tree: every note `i > 1` hangs below note `p[i] < i`, and note `i` mentions serial number `s[i]`. A **chain** `(v, m)` is note `v` with the `m - 1` notes directly above it: `v`, `p[v]`, `p[p[v]]`, and so on, `m` notes in all.

**For each of `q` questions, find the smallest serial number `1, 2, 3, ...` that is not settled in the chain.** A serial is **settled** when at least `t` notes of the chain mention it; `t` is the same for all questions.

The questions are locked, so answer them one after another. Let `last` be the previous answer, `0` before the first. You get two numbers `x y`, and the real question is `v = x XOR last`, `m = y XOR last`.

Write the function `missingSerial(n, t, s, p, q, x, y)` (in Python and C: `missing_serial`) that returns the answers in order.
