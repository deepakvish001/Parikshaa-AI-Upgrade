**For each question, find the fewest pipes a camera must pass through to get from joint `a` to joint `b`.**

- The pipe network is very large. Joint `1` is at the tank.
- Every joint `i` has a pipe to joint `2i` and a pipe to joint `2i + 1`.
- There is also one **bypass pipe** between the two joints `2i` and `2i + 1`.
- The camera can move along any pipe, in both directions.

Write `fewestPipes(a, b)` (in Python and C: `fewest_pipes`) that returns this number for one question.
