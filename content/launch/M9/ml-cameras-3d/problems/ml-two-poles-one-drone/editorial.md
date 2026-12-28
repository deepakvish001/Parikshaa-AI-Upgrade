## Problem

**Find the place of each pole from its marks in several photos, and say whether it can be real and how well it fits.**

```text
Input                  Output
1                      1 1.000000 0.500000 4.000000 0.000000
2 3                    2 1.000000 0.000000 -4.000000 0.000000
100 0 0 0              0 0.000000 0.000000 0.000000 0.000000
0 100 0 0
0 0 1 0
-200 0 0 400
0 -200 0 0
0 0 -2 0
1 25 12.5 1 -25 12.5
1 -25 0 1 25 0
1 30 40 0 -1 -1
```

The first pole is at (1, 0.5, 4) with no error, the second is behind both cameras, the third has only one ray.

## Understand The Problem

- A camera matrix may come with any size and sign; the fixed form makes c the true depth.
- Only the photos that show a pole count, for the place, the depth check and the error.
- The sum that is made small is not the pixel error: each miss is multiplied by its depth.

> **Note:** A place behind a camera also gives a pixel. The fit alone cannot see that, so the depths are checked after.

## Coming Up With The Solution

### Example 1: two cameras 2 apart, both with factor 100

The marks are u = 50 and u = 10. The rows say 50 Z - 100 X = 0 and 10 Z - 100 X = -200. The difference is 40 Z = 200, so Z = 5 and X = 2.5. Check: 100 · 2.5 / 5 = 50 and 100 · 0.5 / 5 = 10.

**Why this example?** Two rows with a different u fix the depth; with equal u the rays would never meet.

### Brute force

One pole at a time with its own small least-squares problem is correct, but thousands of poles make a long Python loop.

### Optimal

Scale and sign the matrices first. Then make a block of rows for all poles and photos and set the hidden ones to 0. Adding products over the photos gives one 3 × 3 system for each pole, and `np.linalg.solve` takes them all together. Poles with fewer than two photos get a harmless system and are blanked.

## Writing The Solution

Read the input, call `locate_poles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: Using the matrices as given. A matrix 100 times larger then counts 10,000 times more in the sum.

**Give every camera the same voice first, then let the rays vote.**
