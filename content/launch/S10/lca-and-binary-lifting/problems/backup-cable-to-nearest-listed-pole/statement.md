An electricity board has `n` poles joined by power lines so that there is exactly one route between any two poles. Every pole `i` except pole `1` has a line of `length[i]` metres to pole `parent[i]`.

Every evening the board sends a list of poles whose transformers are overloaded. **Each listed pole gets its own backup cable to the nearest other pole of the same list.** The cable is laid along the lines. Two backup cables may run along the same line, and each is counted in full, even when two poles choose each other.

**For each list, find the total number of metres of backup cable.** The lists are independent.

Write the function `backupCable(n, parent, length, lists)` (in Python and C: `backup_cable`) that returns one total for each list.
