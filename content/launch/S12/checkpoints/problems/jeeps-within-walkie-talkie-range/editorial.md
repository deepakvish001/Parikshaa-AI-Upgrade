## Problem

**Add up all the time during which the two jeeps are at most D apart.**

```text
Input    Output
5        5.000000
0 0 4
3 1 0
3 1 0
2 1 0
2 1 0
10 0 4
3 -1 0
3 -1 0
2 -1 0
2 -1 0
```

The gap starts at 10 and shrinks by 2 each second. It is at most 5 between 2.5 and 7.5, so 5 seconds.

## Understand The Problem

- Each jeep has its own leg times.
- A finished jeep still stands there and can talk.
- The range is a circle around one jeep.

> **Note:** Touching the range at one instant adds nothing.

## Coming Up With The Solution

### Example 1: one jeep parked, one passing

Let D = 5, one jeep parked at (0, 0), the other at (−10, 3) with velocity (2, 0). The distance is at most 5 when the x gap is within 4, that is from x = −4 to x = 4: from time 3 to time 7, so 4 seconds. If the leg lasted only 5 seconds, the piece would give 2.

**Why this example?** It shows that the roots of the quadratic must be cut to the length of the piece.

### Brute force

Step through time second by second and search inside each second. It is fine for short routes but hard to make exact, and pairing every leg with every leg is O(p·q), too slow.

### Optimal

Merge the two leg lists: a piece ends when either jeep changes. In a piece the relative position is `p + v·s`, with whole numbers p and v. Solve `|p + v·s|^2 ≤ D^2`: with a = |v|^2, the value `a·D^2 − cross(p, v)^2` decides if there are roots, and it is exact in 64 bits. Clip the two roots to the piece. If v is zero, the whole piece counts or none of it.

## Writing The Solution

Read the input, call `talkTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeeps-within-walkie-talkie-ran-run]]

The time complexity is O(p + q) and the extra space is O(p + q).

Common mistake: dividing by zero or skipping the piece when both velocities are equal, and stopping at the end of the shorter route.

**Two moving points become one moving point once you subtract them.**
