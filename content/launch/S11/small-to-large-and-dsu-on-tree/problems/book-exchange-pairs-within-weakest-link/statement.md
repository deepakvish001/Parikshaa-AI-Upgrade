A state has `n` libraries joined by `n - 1` van routes, so there is exactly one path between any two of them. Route `j` joins `u` and `v`, and its van can carry at most `c` extra books.

Library `i` owns `books[i]` books. Two libraries can **swap collections** by sending both loads along the path between them. In the end one of them holds more books than before, by the difference of their sizes. So the swap works only if `|books[a] - books[b]|` is **not more than the smallest `c` on that path**.

**Count the unordered pairs of different libraries that can swap.**

Write the function `exchangePairs(n, books, links)` (in Python and C: `exchange_pairs`) that returns this count. Each entry of `links` is `u, v, c`.
