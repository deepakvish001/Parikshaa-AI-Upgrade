Count walks in a directed graph where every step must use a path with the next letter of a very long string.

- There are `n` camps and one-way paths. There are `k` kinds of beats, named by the first `k` small letters, and every path has one kind. On each beat the scout **must** walk along one path of that kind from her camp.
- Every letter has a fixed word. The **level 0** song of a letter is the letter itself. The **level t** song of a letter is the level `t - 1` songs of the letters of its word, written one after another.
- The string (the song) is the level `K` song of `a`.

With `a → ab` and `b → a`, the songs of `a` at levels 0, 1, 2 and 3 are `a`, `ab`, `aba`, `abaab`.

The scout starts at camp `1`. For each of `q` numbers `L`, she follows only the **first L beats**. **For every L, count the routes of L steps that end at camp `n`, modulo `999983`.** Routes are different if they use a different path at some step; two paths with the same ends and kind are different paths.

Write the function `countRoutes(n, words, K, paths, lengths)` (in Python and C: `count_routes`) that returns one count for every `L`.
