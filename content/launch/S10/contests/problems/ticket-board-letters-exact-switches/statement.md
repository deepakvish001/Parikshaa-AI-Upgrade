Build the smallest row of `U` and `N` letters with the required counts.

- The row has `n` letters, one per ticket. `U` means urgent, `N` normal.
- Exactly `u` letters must be `U` (the rest `N`).
- A **switch** is a place where two neighbouring letters differ. The row must have exactly `k` switches.

**Print the smallest row in dictionary order that obeys both rules** (`N` comes before `U`). If none does, print `-1`.

Write the function `ticketBoard(n, u, k)` (in Python and C: `ticket_board`) that returns the row, or `-1`.
