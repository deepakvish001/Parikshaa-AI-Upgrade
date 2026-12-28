## Problem

**Decode evenly spaced codes between two given codes, once along a line and once along an arc.**

```text
Input         Output
1             0.73105858 0.73105858
1 2 1 3       0.73105858 0.80442968
1.000 0.000   0.73105858 0.73105858
0.000 1.000
1.000
1.000
0.000
```

The two codes are at a right angle and have length 1. Halfway, the arc code still has length 1, while the straight one has shrunk to 0.7071.

## Understand The Problem

- `A` and `B` hold one code in each row, and each pair decides for itself whether the arc is used.
- The angle comes from the directions only, but the walk mixes the codes with their real lengths.
- `m` counts the points, so the gap between two times is `1 / (m - 1)`.

> **Note:** Codes drawn from a wide Gaussian with many numbers have almost the same length. A straight walk leaves that shell and the decoder has rarely seen such codes.

## Coming Up With The Solution

### Example 1: two wooden blocks

Take a = (2, 0) and b = (0, 1) at time 0.5. The angle is a right angle, so both weights are 0.7071. The arc code is (1.4142, 0.7071), and the straight code is (1, 0.5).

**Why this example?** The lengths differ, so it shows that the arc also moves smoothly from the longer length to the shorter one.

### Brute force

For every pair, time and pixel, add up `k` products in a loop. It is correct, but slow Python does work that one matrix product does at once.

### Optimal

Every walk is `p * a + q * b`. Put the weights in tables of shape `(n, m)`. Start with the straight weights everywhere. Work out the cosines, using a harmless 1 where a length is zero, and mark the usable pairs. Only their rows get the sine weights. Broadcasting builds codes of shape `(n, m, k)`, and a product with `W` gives pixels of shape `(n, m, d)`.

## Writing The Solution

Read the input, call `walk_prints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m k d) and the extra space is O(n m d).

Common mistake: Checking only for a cosine near 1. Opposite codes have a sine near 0 too, and the division blows up.

**The arc keeps the length honest, and the fallback keeps the division honest.**
