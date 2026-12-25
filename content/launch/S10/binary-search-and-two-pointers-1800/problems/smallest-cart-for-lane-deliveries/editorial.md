## Problem

**Find the smallest cart that delivers the queue within `T` minutes.**

```text
Input   Output
4 22    7
3 5
2 1
4 1
3 6
```

Capacity 7 allows sacks 1-2 and 3-4, 10 + 12 = 22 minutes. Capacity 6 cannot join sacks 3 and 4, so its best is 24.

## Understand The Problem

- A trip carries consecutive sacks of the queue with total weight at most `C`.
- Its time depends only on the farthest shop.
- A larger `C` keeps every plan of a smaller one, so the least time never rises.

> **Note:** A full cart is not always right: leaving room can keep two far sacks together.

## Coming Up With The Solution

### Example 1: two far sacks at the end

Capacity 10, sacks (weight, distance): (5, 1), (5, 10), (5, 10). Filling the first trip fully costs 20 + 20 = 40. Taking sack 1 alone costs 2 + 20 = 22.

**Why this example?** The greedy cut separates the two far shops.

### Brute force

Try each capacity and all cuts of the queue. The number of cuts doubles with each sack.

### Optimal

Binary search `C` between the heaviest sack and the total weight. `best[i] = min over allowed j of best[j] + 2·max(p[j+1..i])`. `best` never decreases, so among cuts with the same maximum only the leftmost matters. A deque holds the sacks that are larger than all later ones; each neighbour pair gives one candidate, kept in a heap and thrown away when its sacks leave. The front of the deque gives the candidate at the window start.

## Writing The Solution

Read the input, call `smallestCart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-cart-for-lane-deliver-run]]

The time complexity is O(n log n log S) and the extra space is O(n).

Common mistake: filling each trip greedily.

**When greedy fails inside the check, use a DP and make it fast.**
