Choose a step list that both teams can make from their own lists, with the largest score.

- The first team's list is `a`, the second's is `b`. One letter is one step.
- The finale is a list both can get by **crossing out** some steps (maybe none) without reordering the rest.
- Every step of the finale gives `1` point.
- Two neighbouring finale steps make a **flow** if nothing was crossed out between them in `a` **and** in `b`. Every flow gives `d` extra points.
- A letter can occur many times, so keep the copies that score the most.

**Return the largest score.**

Write the function `bestShow(a, b, d)` (in Python and C: `best_show`) that returns it.
