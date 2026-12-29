For each list of poles, add up every listed pole's distance to its nearest other listed pole.

`n` poles are joined so that there is exactly one route between any two. Every pole `i` except pole `1` has a line of `length[i]` metres to pole `parent[i]`.

**Each pole of a list gets its own backup cable to the nearest other pole of the same list,** laid along the lines. Two cables may run along the same line, and each is counted in full, even when two poles choose each other.

**For each list, return the total metres of backup cable.** The lists are independent.

Write the function `backupCable(n, parent, length, lists)` (in Python and C: `backup_cable`) that returns one total for each list.
