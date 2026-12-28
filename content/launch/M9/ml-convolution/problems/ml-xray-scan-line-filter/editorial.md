## Problem

**At every moment, add up weighted readings that lie a fixed number of steps apart and end at the present one.**

```text
Input       Output
2           2.000000 4.000000 5.000000 6.000000 8.000000
5 3 2       2.000000 -0.500000 1.000000
1 2 3 4 5
1 -1 2
3 2 5
4 -1 2
3 0.5
```

With dilation 2 the value at time 4 uses the readings of times 0, 2 and 4: 1 · 1 - 1 · 3 + 2 · 5 = 8.

## Understand The Problem

- The last weight belongs to the present reading.
- Readings before the start count as 0, so early values use fewer weights.
- There is one value for each reading, no fewer and no more.

> **Note:** Sound and text models use this shape. With dilations 1, 2, 4, 8 one after another, a few small filters see far into the past.

## Coming Up With The Solution

### Example 1: an echo

Readings 6 1 0 2, weights 0.5 and 1, dilation 3. Times 0, 1 and 2 have nothing three steps earlier: 6, 1, 0. At time 3 the reading of time 0 comes in: 2 + 0.5 · 6 = 5.

**Why this example?** It shows that the start is quiet and that a far reading enters suddenly.

### Brute force

Two loops, over times and over weights. With 40,000 readings and 200 weights that is 8 million steps in plain Python; it passes here, but each longer scan or filter makes it slower.

### Optimal

Turn the loops round. Weight `j` always looks `d * (K - 1 - j)` steps back, so its share of the output is the whole scan, moved to the right by that much and multiplied. Add one such copy for each weight. When the move is as long as the scan, the copy has left the picture and is skipped.

## Writing The Solution

Read the input, call `line_filter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n K) and the extra space is O(n).

Common mistake: Padding both sides equally, as one does for images. The output has the right length and looks smoother, but it uses readings that have not arrived yet.

**Put all the padding on the left, and the filter cannot cheat.**
