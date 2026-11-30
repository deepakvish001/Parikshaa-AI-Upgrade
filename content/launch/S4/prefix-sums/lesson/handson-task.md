Read `n` and `q` (1 ≤ n, q ≤ 2 · 10^5). Then read `n` integers `a[1..n]`, each with |a[i]| ≤ 10^9. Then read `q` lines, each `l r` with 1 ≤ l ≤ r ≤ n. For each query, print `a[l] + ... + a[r]` on its own line.

A loop per query is too slow when both `n` and `q` are 2 · 10^5. Build a prefix array once, and answer each query in O(1). Watch 2 things: the sum can pass 2^31, and the range includes both of its ends.

For `8 3`, the sales `12 9 15 7 20 11 8 14` and the queries `3 5`, `1 8`, `6 6`, print `42`, `96` and `11`.
