A satellite has 60 switches, numbered `0` to `59`, all **off** at the start. **Find all needed commands** among `n` commands.

- Command `i` is a number `c[i]`: if bit `j` of `c[i]` is `1`, the command flips switch `j`.
- Any set of commands may be sent, each at most once.
- The **reachable patterns** are all switch patterns that can be produced this way, including the one with every switch off.
- A command is **needed** if deleting only that command makes at least one reachable pattern impossible.

Write the function `neededCommands(c)` (in Python and C: `needed_commands`) that returns their numbers (1-based) in increasing order.
