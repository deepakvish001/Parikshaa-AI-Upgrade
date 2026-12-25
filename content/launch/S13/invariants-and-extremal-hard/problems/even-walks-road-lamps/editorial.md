## Problem

**Walk closed rounds of even length, which flip lamps, and find the smallest lamp string that can be left.**

```text
Input   Output
5 5     00001
1 2
2 3
3 4
1 4
4 5
11111
```

Clubs 4 and 5 have an odd number of lit lamps, 3 and 1. Road 5 joins them, so its lamp alone keeps both facts, and `00001` is best.

## Understand The Problem

- A round walk enters and leaves each club equally often. So the parity of lit lamps at a club stays.
- An even walk flips an even number of lamps. So the parity of a whole connected part stays too.
- Nothing else stays: two odd rounds in one part can be joined by a path walked twice.

> **Note:** Parts that are not connected have separate totals.

## Coming Up With The Solution

### Example 1: two triangles joined by a road

Go around the first triangle, cross the road, go around the second, and come back. That is 3 + 1 + 3 + 1 = 8 steps. The road flips twice, so only the two triangles change.

**Why this example?** One triangle alone can not be flipped, but two together can, even when they are far apart.

### Brute force

Collect every walk's lamp set and combine them. With 60000 roads there are far too many sets.

### Optimal

A lamp can be forced off when later lamps can repair the parities. So go from the last road to the first and keep a road only if it joins two groups. This forest repairs all clubs. Each part also needs one road for its total: the last road that closes an odd round. Switch off all others. Solve the forest from the leaves up; where a part's total is wrong, light its extra road and solve again.

## Writing The Solution

Read the input, call `smallestLamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:even-walks-road-lamps-run]]

The time complexity is O((n + m) · log n) and the extra space is O(n + m).

Common mistake: checking the total once for the whole town.

**Find what is kept, then let the latest roads carry it.**
