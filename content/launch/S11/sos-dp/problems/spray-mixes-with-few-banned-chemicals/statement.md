A village shop sells `n` ready spray mixes. There are `m` chemicals, numbered `0` to `m - 1`. Mix `i` is a number `a[i]`: bit `j` is `1` when the mix has chemical `j`. Two mixes may hold the same chemicals. They are still two mixes.

Each of `q` fields has a set `s` of chemicals that are **allowed** on it, written the same way. Any other chemical is **banned** there. The farmer can wash out the risk of a few banned ones: a mix is **usable** on a field if it has **at most `k` banned chemicals**.

**For every field, count the usable mixes.**

Write the function `usableMixes(m, k, a, s)` (in Python and C: `usable_mixes`) that returns the counts in the order of the fields.
