## Problem

**After each added link, count the pairs connected both by roads and by canals.**

```text
Input   Output
4 4     0
1 1 2   1
2 1 2   1
2 3 4   2
1 3 4
```

The first twin pair appears when 1 and 2 have both links, the second when 3 and 4 do.

## Understand The Problem

- A pair is twin exactly when both villages have the same road group and the same canal group.
- Links are only added, so groups only merge.
- A merge in one network changes the labels only on the moved side.

> **Note:** A map from the pair of labels to the number of villages is all that must be kept besides the groups.

## Coming Up With The Solution

### Example 1: a merge that joins many pairs

Take villages 1 to 4 all joined by canal, and roads 1-2 and 3-4. There are 2 twin pairs. Add road 2-3. Now all four share both labels, so there are 6 pairs: the merge added 4.

**Why this example?** One link can create many twin pairs, so checking only its two ends is wrong.

### Brute force

After every day rebuild both groupings and count. That is 50000 days times 100000 work, about 5 billion steps.

### Optimal

Keep a label and a member list per group in each network. When a road joins two road groups, take the smaller one. For each of its villages, remove it from its old label pair, taking away as many pairs as villages remain there; give it the new road label; add it to the new label pair, adding as many pairs as are already there. A village moves only when its group at least doubles, so each moves at most about 16 times per network.

## Writing The Solution

Read the input, call `linkedPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:villages-linked-road-and-canal-run]]

The time complexity is O((n log n + q)) and the extra space is O(n log n).

Common mistake: moving whichever group comes second. A long chain then costs quadratic time.

**When two groupings must agree, count by the pair of labels and merge small into large.**
