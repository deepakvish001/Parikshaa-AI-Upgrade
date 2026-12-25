A jungle has `n` camps and some one-way paths. A scout walks to the beat of a drum. There are `k` kinds of beats, named by the first `k` small letters, and every path belongs to one kind. On each beat the scout **must** walk along one path of that beat's kind that starts at her camp.

The drum song is very long, so it is given by a rule. Every letter has a fixed short word. The **level 0** song of a letter is the letter itself. The **level t** song of a letter is made by writing the level `t - 1` songs of the letters of its word, one after another. The song of the camp is the level `K` song of the letter `a`.

For example, with the words `a → ab` and `b → a`, the songs of `a` at levels 0, 1, 2 and 3 are `a`, `ab`, `aba` and `abaab`.

The scout starts at camp `1`. For each of `q` numbers `L`, she follows only the **first L beats** of the song.

**For every L, count the routes of L steps that end at camp `n`, modulo `999983`.** Two routes are different if they use a different path at some step. Two paths with the same ends and kind are different paths.

Write the function `countRoutes(n, words, K, paths, lengths)` (in Python and C: `count_routes`) that returns one count for every `L`.
