A vegetable seller has two boxes of stone weights. The first box holds `p` stones of `a` kilos each, the second holds `s` stones of `b` kilos each.

A buyer asks for exactly `w` kilos. The vegetables go on one pan of the balance. **Stones may go on either pan**: a stone on the other pan adds its weight, and a stone placed beside the vegetables subtracts its weight. The balance is level when the stones on the other pan minus the stones beside the vegetables make exactly `w` kilos.

**For each buyer's `w`, find the fewest stones that must be placed, or `-1` if it cannot be weighed.** Every buyer is served separately, with full boxes.

Write the function `stonesNeeded(a, b, p, s, loads)` (in Python and C: `stones_needed`).
