## Problem

**Add the squared length of every route from point 1 to point n.**

```text
Input   Output
4 5     34
1 2 1
1 3 2
2 4 3
3 4 1
2 3 1
```

Three routes exist, with lengths 4, 3 and 3, so the total is 34.

## Understand The Problem

- Channels go only from a smaller number to a larger one, so there are no loops.
- Two channels between the same points make two routes.
- The answer is taken modulo `1000000007`.

> **Note:** The number of routes can double at every point, so listing them is hopeless.

## Coming Up With The Solution

### Example 1: two choices, then one

Two channels of 1 km and 2 km go from 1 to 2, and one of 3 km from 2 to 3. Point 2 has 2 routes, length sum 3 and square sum 5. After the last channel the square sum is 5 + 2·3·3 + 9·2 = 41, which is 16 + 25.

**Why this example?** The check against 16 + 25 shows that the formula keeps every route.

### Brute force

Walk every route and square its length. With 20000 points there can be 2^19999 routes.

### Optimal

A route that continues over a channel of length `w` changes from `L` to `L + w`. Its square becomes `L² + 2wL + w²`. Summed over `c` routes this is `q + 2ws + w²c`. So each point keeps three numbers. Visit points from 1 upwards, which makes every incoming channel arrive first.

## Writing The Solution

Read the input, call `dieselSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boat-routes-squared-diesel-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: squaring the total length of all routes, or forgetting the middle term.

**To sum a square over many paths, carry the count, the sum and the sum of squares.**
