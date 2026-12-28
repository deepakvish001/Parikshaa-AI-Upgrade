## Problem

**Send a sound through the same table `k` times, scaled in every round, and give the last shape and the last growth.**

```text
Input   Output
2       2.000000
2 2     1.000000 0.000000
1 2     2.000000
3 0     -1.000000
4 -2
1 3
-2
5
```

The clap 4, -2 is scaled to 1, -0.5. The echoes are (0, 3) and, after scaling, (2, 0), so the last growth is 2.

## Understand The Problem

- The loudness is the largest size, so the scale is never negative.
- A negative table number may flip the sound in every round; that flip stays.
- A silent echo ends the work at once: never divide by 0.

> **Note:** When one direction is stronger than all others, the shape settles on it. This is called power iteration. A quarter turn never settles.

## Coming Up With The Solution

### Example 1: two tones

Table rows 2, 1 and 1, 2, clap (1, 0). Echo (2, 1), growth 2, shape (1, 0.5). Echo (2.5, 2), growth 2.5, shape (1, 0.8). Echo (2.8, 2.6), growth 2.8. The shape goes to (1, 1) and the growth to 3.

**Why this example?** It shows both numbers moving towards their final values.

### Brute force

Keep exact whole numbers and scale once at the end. The numbers get thousands of digits, so it is slow.

### Optimal

One product, one largest size, one division in every round. Scaling a sound scales its echo by the same amount, so the shape is the one you would get without scaling. Never build a power of the table: that costs a full table product each time.

## Writing The Solution

Read the input, call `echo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k n^2) and the extra space is O(n).

Common mistake: Dividing by `w.max()`. For (-4, 1) that is 1, and the sound keeps growing.

**Push, measure, scale, and the strongest direction remains.**
