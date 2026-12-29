**Find the expected number of random letters until at least `r` different signatures have been seen, modulo `998244353`.**

Every second one letter appears: one of the first `c` small letters, each with probability `1/c`, independent of the past. So the letters make a growing row.

You have `k` different **signatures**, words of these letters. A signature is **seen** once it stands in the row as a block of neighbouring letters. One letter can finish several at once, and a signature may lie inside another.

It stops as soon as **at least `r` different signatures** are seen.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `expectedFlashes(c, r, words)` (in Python and C: `expected_flashes`) that returns this number.
