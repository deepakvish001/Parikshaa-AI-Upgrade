**Find the generation with the largest gap, and that gap.** The **gap** of a generation is its heaviest weight minus its lightest weight.

- Panda `1` is the first one, and it alone is generation `1`.
- Every other panda has one parent, and belongs to the generation after its parent's.
- The weight of each panda is known.
- If several generations have the same largest gap, take the earliest one.

Write `widestGeneration(n, weight, parent)` (in Python and C: `widest_generation`) that returns the generation and the gap.
