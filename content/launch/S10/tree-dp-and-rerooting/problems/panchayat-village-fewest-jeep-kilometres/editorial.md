## Problem

**Choose the village where the total length driven by all jeeps is the least.**

```text
Input     Output
4 3       4 9
1 1 1 5
1 2 4
2 3 4
3 4 1
```

From village 4 no road has to carry more than 3 persons, so each road needs one jeep and the cost is 4 + 4 + 1 = 9. No other village is cheaper.

## Understand The Problem

- A road splits the tree into two sides. Only the side without the meeting village sends people across it.
- The jeeps on that road are the people of that side divided by `k`, rounded up.
- A side with no people costs nothing.

> **Note:** The jeeps are counted road by road, so people from different villages can share them.

## Coming Up With The Solution

### Example 1: a short line with a big group at one end

Take three villages in a line with 6, 0 and 1 persons, roads of 2 km and `k = 3`. At village 1 the only traveller comes from village 3: one jeep on each road, cost 4. At village 2, six persons cross the first road in 2 jeeps and one crosses the second: cost 6. At village 3, both roads carry 6 persons: cost 8. Village 1 wins.

**Why this example?** It shows that the number of persons matters only through the number of jeeps.

### Brute force

Fix every village in turn and walk the whole tree to count who crosses which road. That is `n` walks of `n` steps, more than a billion for 40000 villages.

### Optimal

Root the tree at village 1 and find `below[x]`, the people in the subtree of `x`. The cost of village 1 is the sum of `len · ceil(below[x] / k)`. Now move the meeting from a parent to its child `x`. Every other road keeps the same two sides. Only the road between them changes: before, `below[x]` persons crossed it, after, `total − below[x]` do. So each village gets its cost from its parent in constant time.

## Writing The Solution

Read the input, call `meetingVillage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:panchayat-village-fewest-jeep-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking the most central village and stopping. It does have the least cost, but with whole jeeps other villages can tie with it, and one of them may have a smaller number.

**When moving the root changes one road only, rerooting is one line of arithmetic.**
