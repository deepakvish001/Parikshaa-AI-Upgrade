`n` chambers form a tree. Chamber `1` is the root; every other chamber `i` is joined by one pipe to a chamber `p` with a smaller number. Chamber `i` has the clay mark `mark[i]`.

The **branch** of chamber `v` is `v` itself and every chamber whose smoke passes through `v` (its subtree).

**For every chamber `v`, find the smallest number of pipes on the route between two different chambers of its branch with equal marks.** If the branch has no two equal marks, the answer is `-1`.

Write the function `shortestPipes(n, parent, mark)` (in Python and C: `shortest_pipes`).
