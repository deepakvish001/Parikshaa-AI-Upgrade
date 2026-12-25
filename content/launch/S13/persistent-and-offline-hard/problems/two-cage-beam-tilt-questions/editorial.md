## Problem

**For each plan, load the crates `l..r` in order, keep the tilt inside `-k..k`, and end as close to 0 as possible.**

```text
Input       Output
5 3 4       1
3 2 4 3 1   1
1 5 0       2
3 4 2
4 5 0
```

Plan 2 starts at 2. Weight 4 can only go right, so the tilt is -2. Weight 3 then gives 1 (or -5, which breaks). The answer is 1.

## Understand The Problem

- Only `2k + 1 ≤ 61` tilts are legal, so a set of tilts fits in one 64-bit number.
- The limit holds after every crate, not only at the end.
- `-1` means the set of possible tilts became empty.

> **Note:** A crate can throw tilts away. So prefix results cannot be subtracted from each other.

## Coming Up With The Solution

### Example 1: a big tilt is useful

Take `k = 10`, weights 3, 4, 17 and start 0. After 3 the tilt is 3 or -3. After 4 it is 7, -1, 1 or -7. Weight 17 needs a tilt of 7 or more in size: 7 - 17 = -10. The answer is 10.

**Why this example?** Moving towards 0 each time gives 1 before the crate of 17, and the beam breaks. All tilts must be kept.

### Brute force

Pass the set of tilts through each crate of each plan. That is `n · q`, about 3 billion steps.

### Optimal

Cut the row at its middle. From the cut, go left one crate at a time and keep, for each tilt at that point, the mask of tilts it can reach at the cut. Go right in the same way. One crate only joins the rows `s - w` and `s + w`. A plan that crosses the cut takes the mask of its start and the masks of its last point; the nearest final tilt with a common bit wins. The other plans lie fully in one half, so repeat there. Each level costs `n · k`, and there are about 17 levels.

## Writing The Solution

Read the input, call `smallestTilt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-cage-beam-tilt-questions-run]]

The time complexity is O((n log n + q) · k) and the extra space is O(n · k).

Common mistake: shifting a 32-bit `1`. With `k` above 15 the bits run into each other.

**When a step cannot be undone, cut in the middle and grow outwards.**
