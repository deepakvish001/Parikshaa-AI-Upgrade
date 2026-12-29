For each question, say whether a buyer at board `a` can reach board `b` by following arrows.

- There are `n` boards numbered `1` to `n`, and `m` one-way arrows. Every arrow goes to a **larger** number, so there are no circles.
- There are `q` questions, each with boards `a` and `b`. Zero or more arrows may be followed.

Write the function `canWalk(n, arrows, questions)` (in Python and C: `can_walk`). It returns a string of `q` characters: the `i`-th is `1` if the answer to question `i` is yes, else `0`.

The memory limit is small, **128 MB**.
