## Problem

**For each late offer, say how much cheaper the whole network becomes.**

```text
Input    Output
4 4 3    2
1 2 3    3
2 3 8    0
3 4 5
1 4 10
1 3 6
3 4 2
1 2 7
```

The first network takes roads of 3, 8 and 5. The offer between 1 and 3 closes a loop whose dearest road is 8, so it saves 8 - 6 = 2.

## Understand The Problem

- Quotes build one cheapest tree.
- Each offer is judged alone, and nothing is kept for the next one.
- A saving is never negative.

> **Note:** Only the route between the two offered villages can change. Roads elsewhere stay as they were.

## Coming Up With The Solution

### Example 1: a line of three villages

Take quotes 1-2 for 4 and 2-3 for 9, with an offer 1-3 for 5. Adding it makes a triangle. The dearest road, 9, leaves, and 5 comes in, so the saving is 4. An offer 1-2 for 5 would save nothing.

**Why this example?** It shows that the same price can help in one place and not in another.

### Brute force

Rebuild the whole network for every offer. That is 20000 offers times 20000 quotes.

### Optimal

Sort the quotes and join groups with a union-find that hangs the smaller root under the larger and never shortens paths. Store the cost of each hanging link. These costs grow as you go up, and the tree stays only about 15 levels high. For an offer, climb from the end whose link is cheaper until both meet; the last link taken is the dearest road between them.

## Writing The Solution

Read the input, call `offerSavings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:road-offers-how-much-saved-run]]

The time complexity is O(m log m + q log n) and the extra space is O(n + m).

Common mistake: using path compression, which destroys the costs stored on the links.

**A new edge can only replace the dearest edge on the path it closes.**
