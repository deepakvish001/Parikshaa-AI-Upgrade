Three members of a trading team share one weighing scale. `n` lots must be weighed in the given order. Member `p` needs `t[p][i]` minutes for lot `i`.

They work in **shifts**. In a shift one member weighs a block of lots that follow each other. **Every shift has at least `k` lots**, the first and the last one too. When a shift ends and a **different** member takes over, the handover costs `h` minutes. A member may have several shifts, or none.

**Find the smallest total time to weigh all lots, handovers included.** Print `-1` if the lots cannot be split into such shifts.

Write the function `cheapestShifts(t, k, h)` (in Python and C: `cheapest_shifts`) that returns this time.
