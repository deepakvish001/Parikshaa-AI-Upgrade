After the hostel feast, `n` sweets are left on a long tray in one row. Sweet `i` has a taste score `v[i]`. A score can be negative: that sweet has gone bad, but someone still has to take it.

Meera and Kabir take turns, **Meera first**, until the tray is empty. On your turn you do one of these:

- take **one** sweet from the left end or from the right end;
- **once in the whole game**, take **two** sweets together from the same end (the two leftmost or the two rightmost).

Each player has their own single double pick, and nobody is forced to use it. Both can see the whole tray.

A player's total is the sum of the scores they took. Each player plays to make their own total minus the other's total as large as possible.

**Find Meera's total minus Kabir's total when both play their best.**

Write the function `bestLead(v)` (in Python and C: `best_lead`) that returns it.
