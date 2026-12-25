A town's water pipes form a very large network. Joint `1` is at the tank. Every joint `i` has a pipe to joint `2i` and a pipe to joint `2i + 1`. There is also one short **bypass pipe** between the two joints `2i` and `2i + 1`.

A repair camera starts at joint `a` and must reach joint `b`. It can move along any pipe, in both directions, including bypass pipes.

**For each question, find the fewest pipes the camera must pass through.**

Write the function `fewestPipes(a, b)` (in Python and C: `fewest_pipes`) that returns this number for one question.
