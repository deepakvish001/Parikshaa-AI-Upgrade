A temple garden has `m` plots, numbered `1` to `m`. It has `s` kinds of bells, named `A`, `B`, `C`, ... Each kind has its own set of one-way paths. When a bell rings, a visitor **must** take exactly one path of that kind, from the current plot. A path may lead back to the same plot.

The priest writes the order of bells with a growth rule. Each kind has a small word. He starts with the single letter `A`. In one round he replaces **every letter at once** by the word of that letter. He repeats rounds for as long as he likes. The word of `A` begins with `A`, so each new round only adds letters at the end. This gives one endless order of bells.

For example, with words `A → AB` and `B → BA` the rounds give `A`, `AB`, `ABBA`, `ABBABAAB`, and so on.

**For each query `(L, v)`, count the different walks that start at plot `1`, follow the first `L` bells and end at plot `v`.** Two walks differ if they take a different path at some bell. Give each count modulo `10^9 + 7`. If no such walk exists, the count is `0`.

Write the function `bellWalks(words, gates, queries)` (in Python: `bell_walks`). `words[k]` is the word of kind `k`, `gates[k][i][j]` is `1` if kind `k` has a path from plot `i + 1` to plot `j + 1`, and each query is a pair `(L, v)`. It returns one count per query.
