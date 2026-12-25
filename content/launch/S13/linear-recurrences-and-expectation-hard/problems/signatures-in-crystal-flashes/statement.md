A crystal flashes once a second. Every flash has one of `c` colours, each with probability `1/c`, whatever came before. The colours are written as the first `c` small letters, so the flashes make a growing row of letters.

A chemist has `k` different **signatures**. A signature is a word of these letters. It is **seen** as soon as it stands somewhere in the row as a block of neighbouring letters. One flash can finish several signatures at once, and a signature may lie inside another one.

She switches the crystal off as soon as **at least `r` different signatures** have been seen.

**Find the expected number of flashes until then, modulo `998244353`.** The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests this inverse exists.

Write the function `expectedFlashes(c, r, words)` (in Python and C: `expected_flashes`) that returns this number.
