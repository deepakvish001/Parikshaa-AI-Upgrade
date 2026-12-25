## Problem

**For every day, find the shortest drive from s through all the stops, ending anywhere.**

```text
Input       Output
5 2         13
1 1 2 2     5
3 2 4 1
1 3 4 3 5
4 1 5
```

On day 1 every road is needed. Driving each twice costs 20 km. Ending at village 4 means the 7 km back are never driven, so 13 remains.

## Understand The Problem

- The roads form a tree, so between two villages there is exactly one path.
- `parent` and `len` give one road for every village after the first.
- The van ends at whichever stop suits it best.

> **Note:** One pass over the whole tree for every day is too slow: only the stops may cost time.

## Coming Up With The Solution

### Example 1: a short side branch and a long one

Take the start in village 1, a stop 2 km away on one branch and a stop 9 km away on another. A round trip costs 22 km. Visit the 2 km stop first and end at the 9 km stop: 2 + 2 + 9 = 13, which is 22 − 9.

**Why this example?** The saved part is exactly the way home from the last stop, so the farthest stop should be last.

### Brute force

Try every order of the stops, or walk the whole tree for each day. The first is factorial and the second about a billion steps.

### Optimal

Coming back to `s`, every road joining `s` and the stops is driven twice, and no other road. Without return we save the path from the last stop to `s`, and we can always end at the farthest one. To get the round trip fast, sort `s` and the stops by depth-first order and add the distances between neighbours, including last to first: each needed road is counted exactly twice. Distances come from depths and the lowest common ancestor. Because `parent_i < i`, the order and heavy chains need no recursion.

## Writing The Solution

Read the input, call `deliveryRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:van-round-on-the-road-tree-run]]

The time complexity is O((n + K) log n), K is the sum of all k and the extra space is O(n + K).

Common mistake: subtracting the depth of the deepest stop. The distance must be measured from `s`.

**Round trip from depth-first order, minus the longest way back.**
