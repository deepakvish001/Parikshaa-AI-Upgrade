Audit a week of film recommendations with five numbers, beyond the plain hit rate.

You get `views` (views of each film **before** this week), `shelves` (a row per viewer of different films shown) and `watched` (the one film each viewer then watched). Films are numbered from 0. A viewer is a **hit** when the watched film is on their shelf.

**Write `audit_shelves(views, shelves, watched)`.** **Return five numbers** in this order:

1. **Plain hit rate**: hits divided by viewers.
2. **Fair hit rate**: a viewer who watched film $f$ weighs $w = \frac{1}{1 + \text{views}_f}$; sum of $w$ over hits divided by sum of $w$ over all viewers.
3. **Coverage**: the share of all films on at least one shelf.
4. **Head share**: the share of all shelf places holding a head film. Order films by views, largest first, smaller number first on a tie. The **head** is the fewest films from the front of this order that together have **at least half** of all the views.
5. **Lazy hit rate**: the plain hit rate if every viewer got the first `k` films of that order, `k` being the shelf length.

If the first and fifth are close, the app has learnt little more than "show what is famous" (for example "75 percent watched from their shelf" may mean nothing).
