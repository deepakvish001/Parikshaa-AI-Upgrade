**Going from the leftmost spot to the rightmost, list the numbers of the joints that are noticed.** Spots with no joint above them are skipped.

- The first joint is at spot `0` of the floor. From every joint at most two pipes go down, each to a joint one level lower.
- A **left** pipe ends **1 spot to the left** of its joint. A **right** pipe ends **2 spots to the right**.
- On one spot you notice only the water of the **lowest** joint above it. If several are equally low on that spot, the one with the **smallest number**.

Write `dripMap(root)` (in Python and C: `drip_map`) that returns the numbers as a list.
