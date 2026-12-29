For each query `(L, v)`, count the walks from plot `1` to plot `v` that follow the first `L` letters of a self-growing word.

There are `m` plots, `1` to `m`, and `s` bell kinds `A`, `B`, `C`, ... Each kind has its own one-way paths. At each bell you **must** take one path of that kind; it may lead back to the same plot.

The bell order grows by a rule. Each kind has a small word. Start with `A`. In one round replace **every letter at once** by its word, and repeat as long as you like. The word of `A` begins with `A`, so rounds only add letters at the end. With `A → AB` and `B → BA`: `A`, `AB`, `ABBA`, `ABBABAAB`, and so on.

**Count the different walks,** modulo `10^9 + 7`. Two walks differ if they take a different path at some bell. If there is none, the count is `0`.

Write the function `bellWalks(words, gates, queries)` (in Python: `bell_walks`). `words[k]` is the word of kind `k`, `gates[k][i][j]` is `1` if kind `k` has a path from plot `i + 1` to plot `j + 1`, and each query is a pair `(L, v)`. Return one count per query.
