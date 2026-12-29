Two players take sweets from the ends of a row. Find Meera's total minus Kabir's when both play their best.

- There are `n` sweets. Sweet `i` has score `v[i]`, which can be negative, but someone must still take it.
- Meera and Kabir take turns, **Meera first**, until the tray is empty.
- On a turn, take **one** sweet from the left or right end, or
- **once in the whole game**, take **two** together from the same end.
- Each player has their own double pick and need not use it. Both see the whole tray.
- Each plays to make their own total minus the other's as large as possible.

**Return Meera's total minus Kabir's total.**

Write the function `bestLead(v)` (in Python and C: `best_lead`) that returns it.
