## Problem

**Count the seconds whose zone is the same in every journey that fits the log.**

```text
Input           Output
7 4             4
0 2 0 4 0 0 4
```

Zones 2 and 4 at seconds 2 and 4 force zone 3 between them. The seconds after zone 4 and before zone 2 can move, so only 4 seconds are certain.

## Understand The Problem

- `0` means unknown, not zone 0.
- A written second is certain by itself.
- The walls 1 and `m` limit the bag as well.

> **Note:** The possible zones of a second are always one unbroken range.

## Coming Up With The Solution

### Example 1: a fall with one free step

Take m = 9 and the log 6 0 0 4. The second second may be 5 or 6, the third 4 or 5. Only the two written seconds are certain. With 6 0 4 the middle one must be 5.

**Why this example?** A gap with spare time leaves freedom; a gap without spare time fixes everything.

### Brute force

Keeping the whole set of possible zones costs n times m, hopeless for a hall of a billion zones.

### Optimal

A written zone v at distance d allows only v−d to v+d. Instead of testing every pair, pass the limits along: the lowest zone is at least the neighbour's lowest minus 1, the highest at most the neighbour's highest plus 1. One pass each way is enough. If a lowest passes a highest, print -1. Otherwise count the equal ones.

## Writing The Solution

Read the input, call `certainSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bag-tracker-certain-zone-secon-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at the written second on the left.

**When a value moves by at most one per step, two passes give every limit.**
