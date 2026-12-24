## Problem

**Sort the substations into dark, broken and priced, and add up the priced costs.**

```text
Input    Output
7 6      1 4 2 6
1 2 3
2 3 -4
3 2 2
3 4 7
4 5 1
1 6 6
```

Going round 2, 3, 2 lowers the cost by 2 every time. So 2 and 3 have no cheapest route, and neither do 4 and 5 after them.

## Understand The Problem

- Dark means unreachable from the plant.
- Broken means the cost can be pushed down without end.
- Only priced substations enter the sum.

> **Note:** A paying loop that the plant cannot reach does no harm, so the passes must start at the plant only.

## Coming Up With The Solution

### Example 1: a loop with a tail

Take 4 substations with lines 1 to 2 costing 5, 2 to 2 costing -1, 2 to 3 costing 4, and nothing into 4. The loop at 2 can be used again and again, so 2 and 3 are broken. Substation 4 is dark and the plant is priced.

**Why this example?** It has all three groups, and one broken substation that is not on the loop itself.

### Brute force

Compute all pairs, find substations whose cost to themselves is negative, and mark everything the plant reaches through them. It is correct but takes n cubed steps, about 125 million for 500 substations.

### Optimal

From the plant, relax all lines n - 1 times; every cheapest route without a loop is then found. A line that can still lower its end proves a negative loop behind it, and every negative loop reachable from the plant has such a line. So mark those ends, then follow lines forward from them and mark everything you meet. Unreached ones are dark, marked ones broken, the rest priced with their current cost.

## Writing The Solution

Read the input, call `gridReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:subsidy-grid-three-groups-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: stopping at the ends found in the extra check. Substations further along are broken too, even if their own value happened to look steady.

**First find where the negative loop shows itself, then spread that to everything it can reach.**
