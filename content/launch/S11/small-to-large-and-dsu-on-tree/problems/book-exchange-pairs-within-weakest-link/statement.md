`n` libraries form a tree with `n - 1` van routes; route `j` joins `u` and `v` and its van carries at most `c` extra books. Library `i` owns `books[i]` books. **Count the unordered pairs of different libraries that can swap.**

Two libraries can swap collections only if `|books[a] - books[b]|` is **not more than the smallest `c` on the path between them**.

Write the function `exchangePairs(n, books, links)` (in Python and C: `exchange_pairs`) that returns this count. Each entry of `links` is `u, v, c`.
