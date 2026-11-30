**Example 1: AND** (in the AND, OR, NOT section). A ride needs age ≥ 12 **and** height ≥ 140. For `13 135`, the first is true and the second false, so AND is false: `Wait`. Try `12 140`: both are exactly at the boundary, both true: `Ride`.

**Example 2: OR** (same section). Days 6 and 7 are holidays. For 7, the second comparison is true, so `Holiday`. For 3, both are false: `School`.

**Example 3: a range and its NOT** (in the range section). Pleasant means 20 to 30 degrees, both included. For 31 the range is false and its NOT is true, so `Not pleasant`. Exactly one of the two `if`s prints for any temperature.

**Example 4: the leap-year rule** (in the dry run below). Three conditions, two operators, and brackets that matter.

Before running each example, fill a small truth table for the input: the value of each comparison, then the joined result.
