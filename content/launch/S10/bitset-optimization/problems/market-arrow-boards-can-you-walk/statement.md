A large bazaar has `n` signboards, numbered `1` to `n`. There are `m` one-way arrows painted on them. Every arrow leads from a signboard to one with a **larger** number, so nobody can walk in a circle. A buyer moves only along arrows.

You get `q` questions, each with two signboards `a` and `b`: **can a buyer who stands at `a` reach `b`** by following zero or more arrows?

Write the function `canWalk(n, arrows, questions)` (in Python and C: `can_walk`). It returns a string of `q` characters: the `i`-th is `1` if the answer to question `i` is yes and `0` if it is no.

The memory limit is small, **128 MB**.
