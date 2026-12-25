## Problem

**Find how many boxes can go to the markets, at the start and after every change by 1.**

```text
Input     Output
3 3 5 2   8
4 1 3     8
5 1 2     9
3 2       8
1 1       8
4 1       9
1 1
3 3
```

At the start the growers have 8 boxes and the markets take 5 + 1 + 2 = 8. No group of growers is limited by `w = 2` below that, so all 8 go.

## Understand The Problem

- `w` limits each pair of a grower and a market.
- A box may stay at home.
- A change by 1 can move the answer by at most 1.

> **Note:** Growers and markets are only told apart by their numbers, so equal ones can swap their roles.

## Coming Up With The Solution

### Example 1: a middle group

Take growers with 9, 9, 1, 1 boxes, markets with 7, 7, 1 and `w = 2`. For `i = 0` the bound is 20. For `i = 2` it is 1 + 1 for the small growers plus 4 + 4 + 1, so 11. For `i = 4` it is 7 + 7 + 1 = 15. The answer is 11.

**Why this example?** Neither all boxes nor all room is the limit here.

### Brute force

Sending box by box in a flow network, again after each change, is far too slow.

### Optimal

By the max-flow min-cut theorem the answer is the smallest cut. Choose the `i` growers whose own edge is not cut. The others give their boxes, and market `j` gives `min(c_j, i * w)`. The best choice is the `i` largest growers. One box more for a grower with `v` boxes is one more for the last of the growers with `v`, so the order stays. The bound then grows by 1 for all smaller `i`. A market changes the bound for all `i` with `i * w` above `c_j`. So each change is one point in a tree that keeps sums and smallest prefix sums.

## Writing The Solution

Read the input, call `mostBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apple-boxes-growers-markets-ch-run]]

The time complexity is O(n log n + m + q log n) and the extra space is O(n + the largest number).

Common mistake: Changing the first of the equal growers when one grows.

**Write the greedy's limit as a cut, and changes become borders.**
