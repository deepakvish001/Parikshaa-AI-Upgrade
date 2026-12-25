A joiner builds a puzzle chest. Its lock is a square panel `a` of `n × n` numbers, and the **lock number** is the determinant of the panel modulo `998244353`.

A customer considers `q` changes. Change `k` replaces the number in row `i`, column `j` by `v`. Every change is judged **on the original panel**: changes do not add up.

**For each change, find the lock number the chest would have.**

Write the function `changedDeterminants(n, a, changes)` (in Python and C: `changed_determinants`). Each change is `(i, j, v)` with rows and columns counted from `1`.
