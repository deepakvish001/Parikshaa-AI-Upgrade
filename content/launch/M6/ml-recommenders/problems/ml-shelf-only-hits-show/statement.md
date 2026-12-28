A film app shows every viewer a small shelf of films. Its weekly report says "75 percent of viewers watched a film from their shelf", and the team is happy. But small films complain that nobody ever sees them. You must read the same week again, with five numbers.

You get `views` (how often each film was watched **before** this week), `shelves` (one row per viewer, the films shown to that viewer, all different) and `watched` (the one film each viewer then watched). Films are numbered from 0. A viewer is a **hit** when the watched film is on their own shelf.

**Write `audit_shelves(views, shelves, watched)`.** Return five numbers in this order:

1. **Plain hit rate**: hits divided by viewers.
2. **Fair hit rate**: a viewer who watched film $f$ weighs $w = \frac{1}{1 + \text{views}_f}$, so a rare film counts more. It is the sum of $w$ over the hits, divided by the sum of $w$ over all viewers.
3. **Coverage**: the share of all films that are on at least one shelf.
4. **Head share**: the share of all shelf places that hold a head film. Order the films by views, largest first, the smaller number first on a tie. The **head** is the fewest films from the front of this order that together have **at least half** of all the views.
5. **Lazy hit rate**: the plain hit rate if every viewer got the same shelf, the first `k` films of that order, where `k` is the shelf's length.

If the first and the fifth number are close, the app has learnt little more than "show what is famous".
