## Problem

**Find the smallest positive rise of a one-road swap and how many swaps reach it.**

```text
Input   Output
4 7     1 3
1 2 4
2 3 6
3 4 6
1 4 6
1 3 6
2 4 7
1 2 5
```

Road 2-4 of price 7 gives rise 1 with two different plan roads of price 6. The second 1-2 road of price 5 gives rise 1 once. The other two outside roads give rise 2 at best, so the answer is 1 3.

## Understand The Problem

- A swap is valid only if the removed road lies on the plan path of the added road.
- No road on that path is dearer than the added road, because the plan is cheapest.
- Rise 0 means another cheapest plan; it must be skipped.

> **Note:** The answer can count many swaps for one outside road.

## Coming Up With The Solution

### Example 1: a path with a tie on top

Plan path prices 2, 9, 2 and an outside road of price 9 between its ends. Removing the 9 gives rise 0, which does not count. Each road of price 2 gives rise 7. So the answer is 7 with 2 swaps.

**Why this example?** The dearest road is useless here, so the second distinct price is needed.

### Brute force

Try every pair of an outside and a plan road and test connectivity. That is far too slow for 15000 villages.

### Optimal

For an outside road of price `p`, the best road to remove is the dearest one on the path that is below `p`. All path roads are at most `p`, so that is either the largest price or, if the largest equals `p`, the second largest distinct price. Root the plan tree and use binary lifting where each jump stores both prices with their counts. Joining two pieces adds counts of equal prices. Take the best rise over all outside roads and sum the counts that reach it.

## Writing The Solution

Read the input, call `cheapestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-extra-cost-road-swaps-run]]

The time complexity is O((n + m) log n) and the extra space is O(n log n).

Common mistake: keeping only the maximum, or forgetting that equal maxima from two pieces add their counts.

**A strict improvement needs the strict second maximum.**
