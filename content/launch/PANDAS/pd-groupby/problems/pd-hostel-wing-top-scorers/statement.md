On hostel day every wing gives prizes to its own residents. The result sheet has one row per resident: the wing, the roll number and the points.

In each wing the **best `k`** residents win. A resident with more points is better. **With equal points, the smaller roll number is better.** A wing with fewer than `k` residents gives a prize to all of them.

**Write the function `wing_winners(df, k)`.** `df` has the columns `wing` (text), `roll` (int) and `points` (int). Return a DataFrame with the winners and these three columns, ordered by `wing` alphabetically and, inside a wing, from best to worst.

The program around the function is written for you. It prints every returned row as `wing roll points`.
