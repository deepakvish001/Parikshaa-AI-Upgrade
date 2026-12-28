## Problem

**Give every stall a score that says how much more room it has than its own neighbours.**

```text
Input   Output
1       0.875000 1.333333 0.875000 4.958333
4 1 2
0
1
2
10
```

The three stalls at 0, 1 and 2 score near 1, and the one at 10 has about five times their room.

## Understand The Problem

- `r(b)` belongs to the neighbour, not to the stall being scored.
- Neighbours need not be mutual: 10 has the neighbour 2, but not the other way round.
- The value `0.5` for a pile keeps the division possible.

> **Note:** The larger of radius and distance calms the score. Inside a crowd all members then look equally far, so tiny differences do not matter.

## Coming Up With The Solution

### Example 1: a pile of two and one stall apart

Places 5, 5, 8 and k = 1. The radii are 0, 0 and 3. Both stalls at 5 get room 0, replaced by 0.5. The stall at 8 has two neighbours at equal distance 3, so its room is 3. Scores: 1, 1 and 3 / 0.5 = 6.

**Why this example?** It shows a pile, and a tie that gives more than k neighbours.

### Brute force

Sort all other stalls for every stall and loop over the lists. With 3,000 stalls that is 9 million distances and 3,000 sorts in slow Python.

### Optimal

Build the squared distances as whole numbers and make the diagonal huge. A partition finds the k-th smallest of each row without a full sort. Comparing rows with that limit gives a neighbour table. Both averages are sums along its rows; the second one is a product of the table with the vector of 1 / m(b).

## Writing The Solution

Read the input, call `lonely_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 d) simple steps, all inside NumPy and the extra space is O(n^2).

Common mistake: Counting the stall as its own neighbour at distance 0, which silently uses k - 1.

**Lonely means more room than your neighbours have.**
