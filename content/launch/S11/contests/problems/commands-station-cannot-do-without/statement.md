A satellite has 60 switches, numbered `0` to `59`, and all of them start **off**. The ground station has `n` commands. Command `i` is given as a number `c[i]`: if bit `j` of `c[i]` is `1`, the command flips switch `j`.

The station may send any set of its commands, each one at most once. The **reachable patterns** are all switch patterns that can be produced this way, including the pattern with every switch off.

The station wants to clean up its table. A command is **needed** if deleting only that command makes at least one reachable pattern impossible.

**Find all needed commands.**

Write the function `neededCommands(c)` (in Python and C: `needed_commands`) that returns their numbers (1-based) in increasing order.
