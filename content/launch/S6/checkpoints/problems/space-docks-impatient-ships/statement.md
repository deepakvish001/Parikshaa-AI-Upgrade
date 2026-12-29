**Find how many ships leave, and which dock serves the most ships.**

A port has `k` docks, numbered `1` to `k`, all free at the start. `n` ships arrive in the given order; ship `i` arrives at minute `a` and needs a dock for `d` minutes.

- If some docks are free, the ship takes the free one with the **smallest number**. A dock whose work ends at minute `a` is free at minute `a`.
- Otherwise it books the dock that will be free first (smallest number on a tie) and waits. That dock's next booking can start only after this ship is done.
- If this wait is **more than** `w` minutes, the ship leaves at once and books nothing.

If several docks serve the most ships, take the smallest number.

Write `portReport(k, w, ships)` (in Python and C: `port_report`) that returns these two numbers.
