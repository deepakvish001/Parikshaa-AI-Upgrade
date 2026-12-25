## Problem

**Count the ordered pairs of posts whose rope leaves enough area on both sides.**

```text
Input   Output
4 3 3   4
0 0
2 0
2 2
0 2
```

On the square, a rope between neighbours lies on the fence. The two diagonals cut it into halves, and both directions count, so the answer is 4.

## Understand The Problem

- The pair is ordered: the aircraft part goes counter-clockwise from `i` to `j`.
- Twice the area of a polygon with integer corners is an integer, so no decimals are needed.
- The values reach about 8 · 10^12, beyond 32 bits.

> **Note:** The public need turns into an upper limit: the aircraft part may have at most the whole minus `Q`.

## Coming Up With The Solution

### Example 1: a long ground with four posts

Take the posts (0,0), (3,0), (1,2), (0,2). Twice the whole area is 8. The part 1, 2, 3 has 6 and the part 3, 4, 1 has 2. The part 2, 3, 4 has 4 and the part 4, 1, 2 has 6. With P = 1 and Q = 5 the aircraft part may have 1 to 3, so only the part with 2 passes.

**Why this example?** The same rope is good in one direction and bad in the other.

### Brute force

Try every pair and add up the area while walking round. There are 1.6 billion ordered pairs at the largest size, too many.

### Optimal

For a fixed `i`, moving `j` forward only adds area, because the ground is convex. So the good `j` are one run, from the first with area at least `P` to the last with area at most `total - Q`. Prefix sums of cross products, over the post list written twice, give the area in O(1). When `i` moves forward, every part that ends at `j` gets smaller, so both ends of the run only move forward. The two pointers make O(n) steps in all.

## Writing The Solution

Read the input, call `countRopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:airshow-rope-two-zones-post-pa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Letting `j` stop at post `n`, so parts that pass the last post are lost.

**On a convex border, area grows with the arc, so pointers can follow it.**
