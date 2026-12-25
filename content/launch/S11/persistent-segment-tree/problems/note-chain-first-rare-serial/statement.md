The State Archive records every transfer of a bundle on a note. Note `1` is the first one. Every other note `i` was written below one earlier note `p[i]`, with `p[i] < i`, so the notes form a tree. Note `i` mentions one serial number `s[i]`.

A **chain** `(v, m)` is note `v` together with the `m - 1` notes directly above it: `v`, `p[v]`, `p[p[v]]`, and so on, `m` notes in all.

A serial number is **settled** in a chain when at least `t` notes of the chain mention it. The number `t` is the same for all questions.

You must answer `q` questions one after another. **For each question, find the smallest serial number `1, 2, 3, ...` that is not settled in the chain.**

The questions are locked. Let `last` be the answer to the previous question, and `0` before the first. A question is given as two numbers `x y`, and the real question is `v = x XOR last`, `m = y XOR last`.

Write the function `missingSerial(n, t, s, p, q, x, y)` (in Python and C: `missing_serial`) that returns the answers in order.
