A square panel `a` has `n × n` numbers, and its **lock number** is the determinant of the panel modulo `998244353`. There are `q` changes; change `k` replaces the number in row `i`, column `j` by `v`. **For each change, find the lock number the panel would have.**

Every change is judged **on the original panel**: changes do not add up.

Write the function `changedDeterminants(n, a, changes)` (in Python and C: `changed_determinants`). Each change is `(i, j, v)` with rows and columns counted from `1`.
