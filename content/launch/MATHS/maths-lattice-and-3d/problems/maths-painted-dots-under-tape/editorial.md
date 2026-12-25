## Problem

**For each segment, count the lattice points on it whose `x + y` is even.**

```text
Input     Output
4         5
0 0 4 4   2
0 0 4 2   3
1 0 7 0   0
0 1 3 4
```

The four tapes pass 5, 3, 7 and 4 lattice points. Only the even sums have dots, which leaves 5, 2, 3 and 0.

## Understand The Problem

- Both ends count.
- A tape may be one single point.
- Coordinates reach 10^9, so a tape may hold 2 billion lattice points.

> **Note:** The difference of two coordinates can be 2·10^9, which is close to the 32-bit limit. Use 64-bit numbers.

## Coming Up With The Solution

### Example 1: a tape with an uneven step

Take the tape from (1,1) to (7,4). Here dx = 6 and dy = 3, so g = 3 and one step is (2,1). The points are (1,1), (3,2), (5,3), (7,4) with sums 2, 5, 8, 11. The sum grows by 3 each time, so its parity flips, and 2 dots are under the tape.

**Why this example?** The step here is odd, so dots and bare points take turns.

### Brute force

Try every integer x between the ends and keep those where y is an integer. One tape can be 2·10^9 wide, so this is far too slow.

### Optimal

Let g be the gcd of |dx| and |dy|. A lattice point on the segment must be the start plus a whole number t of steps (dx/g, dy/g), because the two parts of the step share no factor. So t runs from 0 to g. The sum x + y changes by dx/g + dy/g per step. If that is even, all g + 1 points have the colour of the start. If it is odd, the colours alternate: from an even start there are g//2 + 1 dots, from an odd start (g + 1)//2. When g is 0 the tape is one point.

## Writing The Solution

Read the input, call `dotsUnder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-painted-dots-under-tape-run]]

The time complexity is O(q log C), C is the largest coordinate and the extra space is O(1).

Common mistake: taking half of the points in every odd case. The answer depends on the colour of the first point.

**Lattice points on a segment are equal steps of size gcd.**
