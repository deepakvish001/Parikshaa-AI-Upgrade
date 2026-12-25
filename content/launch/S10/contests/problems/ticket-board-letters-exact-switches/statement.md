The wall board of an IT helpdesk shows today's `n` tickets as a row of letters, one per ticket. `U` means urgent and `N` means normal.

The team lead fixes two numbers. Exactly `u` tickets must be `U` (all others are `N`). A **switch** is a place where two neighbouring letters are different, and the row must have exactly `k` switches.

**Print the smallest row in dictionary order that obeys both rules** (`N` comes before `U`). If no row obeys them, print `-1`.

Write the function `ticketBoard(n, u, k)` (in Python and C: `ticket_board`) that returns the row, or `-1`.
