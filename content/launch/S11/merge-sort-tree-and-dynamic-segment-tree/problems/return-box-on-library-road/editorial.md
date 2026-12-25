## Problem

**After readers move in and out, find the cheapest allowed point for the box and its total walking distance.**

```text
Input     Output
7         2 34
1 2 3     5 34
1 10 2    10 10
1 20 1
2 0 100
2 5 8
1 2 -3
2 0 100
```

At first 3 of the 6 readers live at point 2, so the cost stays 34 from point 2 to point 10. The smallest point is 2, and in [5, 8] it is 5. After the three leave, point 10 holds 2 of 3 readers.

## Understand The Problem

- An event of type 1 changes how many readers live at one point.
- An event of type 2 asks, and changes nothing.
- The box may stand at any metre of `[a, b]`, also where nobody lives.

> **Note:** The cost can reach about 3 × 10^17, so it needs a 64-bit number.

## Coming Up With The Solution

### Example 1: five readers

Readers live at 3, 8, 8, 20 and 21. Half of five, rounded up, is three. Counting from the left, the third reader is at 8. So 8 is the best point, with cost 5 + 0 + 0 + 12 + 13 = 30. If only [12, 18] is allowed, the cost rises as we move right of 8, so we take 12.

**Why this example?** The mean of these points is 12, yet 8 is cheaper, so the average is the wrong guess.

### Brute force

Try every point with readers and both ends of the stretch, and add up all distances for each. That is far too slow for 30000 events.

### Optimal

Moving the box right by one metre adds the readers on the left to the cost and removes the readers on the right. So the cost falls until half of the readers are passed, and never falls after that. The smallest best point is the position of reader number (W+1)/2, and clamping it into [a, b] gives the answer. A segment tree over 0 to 10^9 stores for each node the readers and the sum of their points; a node is made only when someone moves into its part. Descend to find the reader. With the count and sum at or left of p, the cost is p·left - leftSum plus the rest's sum minus p times the rest.

## Writing The Solution

Read the input, call `dropBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:return-box-on-library-road-run]]

The time complexity is O(q log C), C = 10^9 and the extra space is O(q log C).

Common mistake: using total / 2 rounded down, which stops one reader early when the total is odd.

**The best meeting point is the half-way person, and a segment tree can find that person.**
