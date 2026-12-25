A big brick kiln has `n` firing chambers joined by flue pipes. Chamber `1` is at the chimney. Every other chamber `i` sends its smoke through one pipe to a chamber `p` with a smaller number. So the pipes form a tree. Chamber `i` holds bricks stamped with the clay mark `mark[i]`.

The **branch** of chamber `v` is `v` itself and every chamber whose smoke passes through `v`. An inspector wants two different chambers of one branch that hold the **same clay mark**, with as few pipes between them as possible.

**For every chamber `v`, find the smallest number of pipes on the route between two different chambers of its branch with equal marks.** If the branch has no two equal marks, the answer is `-1`.

Write the function `shortestPipes(n, parent, mark)` (in Python and C: `shortest_pipes`).
