Build a reporting chart from a row of `n` drivers and find, for every driver, the place of the driver they report to.

The driver at place `i` (from `1` to `n`) has `years[i]` years of service.

- In a group of neighbouring drivers, the one with the **most years** becomes its head. If `k` drivers share the most years, count them from the left and take driver number `k / 2` **rounded up**.
- The drivers left of the head form one group and those to the right another. The head of each of these groups reports to this head.
- At the start the whole row is one group.

**For every driver, give the place of the driver they report to.** The head of the whole row reports to nobody, so write `0`.

Write the function `bossSeats(years)` (in Python and C: `boss_seats`).
