At the Navratri evening, `n` dancers stand in a **ring**. Their heights, going round the ring, are `h[0], h[1], ..., h[n-1]`, and dancer `n-1` stands next to dancer `0`.

The teacher splits the whole ring into teams. A team is a group of **neighbours** in the ring, and every team must have **at least 2 and at most `k` dancers**. Every dancer joins exactly one team. A team may go across the join, for example dancers `n-1` and `0` together.

The unevenness of a team is its tallest height minus its shortest height.

**Find the smallest possible total unevenness of all teams.** If the ring cannot be split like this, the answer is `-1`.

Write the function `leastUneven(h, k)` (in Python and C: `least_uneven`) that returns this total.
