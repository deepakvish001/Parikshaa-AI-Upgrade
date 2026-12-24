Buried cables form a tree: `n` joints and `n - 1` trenches, each with a length in metres. A supply from a substation at joint `s` to a factory at joint `a` follows the only route between them.

You get `q` questions. Each question picks a substation `s` and two factories `a` and `b`. The two supplies start together and later split. **Find how many metres of trench the two routes share.** The substation and the factories may be any joints, even the same one.

**Answer every question.**

Write the function `sharedTrench(n, u, v, w, s, a, b)` (in Python and C: `shared_trench`) that returns one number for each question.
