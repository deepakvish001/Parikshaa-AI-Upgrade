For each question, find how many metres of trench the routes from `s` to `a` and from `s` to `b` share.

- There are `n` joints and `n - 1` trenches forming a tree, each with a length in metres.
- A supply follows the only route between two joints.
- There are `q` questions, each with a substation `s` and two factories `a` and `b`. They may be any joints, even the same one.

**Return the shared length for every question.**

Write the function `sharedTrench(n, u, v, w, s, a, b)` (in Python and C: `shared_trench`) that returns one number for each question.
