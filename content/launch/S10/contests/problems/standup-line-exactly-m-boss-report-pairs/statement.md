An IT helpdesk has `n` agents. Agent `1` is the head, and every other agent `i` reports to one boss `p[i]` with `p[i] < i`.

All `n` agents stand in one line for a photo. A **close pair** is two agents who stand next to each other where one is the direct boss of the other. It does not matter which of the two is on the left.

**Count the orders of the line that have exactly `m` close pairs.** Two orders are different if some place holds a different agent. Print the count modulo `998244353`.

Write the function `countLines(n, boss, m)` (in Python and C: `count_lines`) that returns this number.
