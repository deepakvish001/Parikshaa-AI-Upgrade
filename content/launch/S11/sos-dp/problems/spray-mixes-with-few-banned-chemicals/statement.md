There are `n` spray mixes and `m` chemicals, numbered `0` to `m - 1`; bit `j` of `a[i]` is `1` when mix `i` has chemical `j`. Each of `q` fields has a set `s` of **allowed** chemicals, written the same way; any other chemical is **banned** there.

**For every field, count the usable mixes.** A mix is **usable** if it has **at most `k` banned chemicals**. Two mixes with the same chemicals are still two mixes.

Write the function `usableMixes(m, k, a, s)` (in Python and C: `usable_mixes`) that returns the counts in the order of the fields.
