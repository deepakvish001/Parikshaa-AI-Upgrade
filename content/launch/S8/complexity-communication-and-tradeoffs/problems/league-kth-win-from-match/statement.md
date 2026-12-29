Answer many queries: in which match did a team get its `k`-th win, counting from a given match?

There are `n` matches, numbered `1` to `n` in the order played. Teams are numbered `1` to `n`, and `winner` says which team won each match.

There are `q` questions. A question `(t, l, k)` means: counting only matches numbered `l` or later, **in which match did team `t` get its `k`-th win?** If team `t` does not have `k` wins there, the answer is `-1`.

Write the function `winMatches(winner, queries)` (in Python and C: `win_matches`) that returns one answer for each question, in order.
