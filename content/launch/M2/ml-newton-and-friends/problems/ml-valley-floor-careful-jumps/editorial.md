## Problem

**Walk to a low place with bowl jumps that are made safe in two ways: a shift of the bend table and a halving of the step.**

```text
Input                 Output
1                     1.250000000
1 1 0.125 0.2 0.001   1 2 1
-1
0
1
0.5
```

The bend -0.25 is lifted to 0.125, which gives the long jump 3. Two halvings bring it down to 0.75, and the drone lands on 1.25.

## Understand The Problem

- The shift is made anew for each jump; it does not add up.
- $t$ starts at 1 for each jump, so good places get full jumps.
- $g \cdot s$ is below 0, so the allowed height is always below the present one.

> **Note:** Near the floor of a valley no shift and no halving are needed any more, and the jumps have the speed of the plain method.

## Coming Up With The Solution

### Example 1: one direction with a tiny bend

Let A = -1, b = 0, c = 1, x = 0.5 and floor 0.5. The slope is -0.375 and 0.75 is added to the bend -0.25. The jump is 0.375 / 0.5 = 0.75, to 1.25. With share 0.2 the allowed height is -0.109 - 0.056 = -0.166, and the height is -0.171: no halving.

**Why this example?** Beside sample 1 it shows that a larger floor gives a shorter, safer jump.

### Brute force

Turn the table step by step to find its eigenvalues and eliminate by hand. It gives the same path, but for 40 directions each jump costs hundreds of thousands of plain operations.

### Optimal

If every eigenvalue of the used table is positive, then g · s = -s · H s is negative and the ground falls at first along s. So some small enough t must pass the test, and the halving always ends. `eigvalsh` gives the smallest eigenvalue; adding a number to the diagonal moves all of them by just that number.

## Writing The Solution

Read the input, call `find_floor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(most · d^3) and the extra space is O(d^2).

Common mistake: Accepting any lower height. Steps can then lower the ground by less and less and never reach a flat place.

**First make sure the direction goes down, then make sure the step is short enough.**
