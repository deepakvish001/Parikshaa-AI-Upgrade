A register has `n` pages in a row, numbered `1` to `n`. Every page holds one vote count, any integer (it may be negative). The counts are lost, but an auditor remembers `q` rules.

A rule `a b len d` says: for every `i` from `0` to `len - 1`, the count on page `b + i` equals the count on page `a + i` plus `d`. The two stretches may overlap.

Read the rules in order. **Find the first rule `t` that cannot be true together with all rules before it.** If every rule can be true together, `t = 0`.

**Also find `f`:** take only the rules before rule `t` (all rules when `t = 0`). `f` is the largest number of pages whose counts can be chosen completely freely, so that the counts of all other pages are then fixed by them.

Write the function `firstClash(n, rules)` (in Python and C: `first_clash`) that returns `t` and `f`.
