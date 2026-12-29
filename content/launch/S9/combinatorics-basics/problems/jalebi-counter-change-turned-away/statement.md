**Add up the number of buyers turned away over every different queue, modulo `1000000007`.**

- A plate costs ten rupees. `n` buyers hold a ten rupee note and `m` buyers hold a twenty rupee note. Each wants one plate.
- The counter starts with `f` ten rupee notes.
- A buyer with a ten is always served, and the note goes into the drawer.
- A buyer with a twenty needs one ten back. If the drawer has one, the buyer is served and takes it. If it is empty, the buyer is **turned away**, leaves with the twenty, and the queue moves on.
- Only the kind of note matters, so a queue is a line of `n` tens and `m` twenties.

Write the function `turnedAway(n, m, f)` (in Python and C: `turned_away`) that returns this sum.
