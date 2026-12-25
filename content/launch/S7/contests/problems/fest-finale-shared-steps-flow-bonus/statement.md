Two hostel dance teams will close the college fest together. Each team has a practice list of steps, written as a string of small letters: one letter is one step. The first team's list is `a` and the second team's list is `b`.

The finale is a new list of steps that both teams can get from their own list by **crossing out** some steps (maybe none) without changing the order of the rest.

The judges score it like this:

- every step of the finale gives `1` point;
- two steps that come one after the other in the finale make a **flow** if nothing was crossed out between them, in list `a` **and** in list `b`. Every flow gives `d` extra points.

The same letter can occur many times in a list, so it matters which copy a team keeps. Keep the copies that score the most.

**Find the largest score the finale can get.**

Write the function `bestShow(a, b, d)` (in Python and C: `best_show`) that returns it.
