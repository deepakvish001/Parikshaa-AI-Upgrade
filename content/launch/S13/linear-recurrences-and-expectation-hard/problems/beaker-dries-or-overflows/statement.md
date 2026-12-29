**For each of `q` starting numbers of drops, find the expected number of minutes until a beaker is empty or overflows, modulo `998244353`.**

Every minute exactly one thing happens, independent of the past. Let `W = w[0] + w[1] + ... + w[k]`.

- With probability `w[0] / W` the beaker has 1 drop less.
- With probability `w[j] / W` it has `j` drops more (`j = 1, 2, ..., k`).

It ends as soon as the beaker is **empty**, or has **`N` drops or more**.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `expectedMinutes(N, w, starts)` (in Python and C: `expected_minutes`) that returns the answers.
