## Problem

**Choose a side of a line through the telescope that collects the largest total value.**

```text
Input      Output
4          8
2 1 5
-1 2 3
-2 -1 -4
1 -3 2
```

The values are 5, 3, −4 and 2. The pair 5 and 3 fits on one side without the lamp, giving 8, and nothing does better.

## Understand The Problem

- A side is decided by the direction it faces.
- A source is seen when its angle differs from that direction by less than 90 degrees.
- A source exactly 90 degrees away is on the line and is not seen.

> **Note:** With negative values, the best direction may be an exact border, where unwanted lamps sit on the line.

## Coming Up With The Solution

### Example 1: two lamps on one line

Put a star of 10 straight up and lamps of −100 straight left and right. Facing slightly left or right sees one lamp. Facing straight up, both lamps are on the line and the total is 10.

**Why this example?** Only one single direction gives the answer, so checking between borders is not enough.

### Brute force

Try each border direction and its two close neighbours, and add all sources each time. That is quadratic.

### Optimal

Source `(x, y)` is seen for directions strictly between `(y, −x)` and `(−y, x)`. Sort these 2n borders by angle and turn once around. Start with the total just after angle 0. At each angle, first subtract everything that leaves and record the total: this is the value exactly at that angle. Then add everything that enters and record again. The pseudo angle `u / (|u| + |v|)` separates different directions safely for these coordinates.

## Writing The Solution

Read the input, call `bestView`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dome-shutter-stars-and-lamps-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: handling equal angles one event at a time, or letting entries come before exits.

**In an open half plane, the order at a tie is the whole problem.**
