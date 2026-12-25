A space port has `k` docks, numbered `1` to `k`. All are free at the start. `n` ships arrive in the given order; ship `i` arrives at minute `a` and needs a dock for `d` minutes.

When a ship arrives:

- If some docks are free, it takes the free dock with the **smallest number**. A dock whose work ends at minute `a` is already free at minute `a`.
- Otherwise it books the dock that will be free first (smallest number on a tie) and waits. The next booking of that dock can start only after this ship is done.
- But if this wait is **more than** `w` minutes, the ship leaves at once and books nothing.

**Find how many ships leave, and which dock serves the most ships.** If several docks serve the most, take the smallest number.

Write the function `portReport(k, w, ships)` (in Python and C: `port_report`) that returns these two numbers.
