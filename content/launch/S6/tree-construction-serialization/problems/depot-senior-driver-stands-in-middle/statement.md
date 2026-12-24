At a bus depot, `n` drivers stand in one row, at places `1` to `n`. The driver at place `i` has `years[i]` years of service.

The depot makes its reporting chart like this.

- From a group of neighbouring drivers, the one with the **most years** becomes the head of the group. If `k` drivers share the most years, count them from the left and take driver number `k / 2` **rounded up**.
- The drivers to the left of the head form one group and those to the right form another. The head of each of these groups reports to this head.
- At the start the whole row is one group.

**For every driver, find the place of the driver they report to.** The head of the whole row reports to nobody, so write `0`.

Write the function `bossSeats(years)` (in Python and C: `boss_seats`).
