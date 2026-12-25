A beaker stands under a faulty tap. It holds a whole number of drops. Every minute exactly one of these things happens, whatever happened before. Let `W = w[0] + w[1] + ... + w[k]`.

- With probability `w[0] / W` one drop dries up, and the beaker has 1 drop less.
- With probability `w[j] / W` the tap lets `j` drops fall in together, and the beaker has `j` drops more (`j = 1, 2, ..., k`).

The experiment ends as soon as the beaker is **empty**, or as soon as it has **`N` drops or more** (then it overflows).

You get `q` starting numbers of drops. **For each of them, find the expected number of minutes until the experiment ends, modulo `998244353`.** The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests this inverse exists.

Write the function `expectedMinutes(N, w, starts)` (in Python and C: `expected_minutes`) that returns the answers.
