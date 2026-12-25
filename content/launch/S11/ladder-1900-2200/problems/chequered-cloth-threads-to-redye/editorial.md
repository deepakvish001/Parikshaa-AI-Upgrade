## Problem

**After every demand, find the fewest threads to dye again, or say that the demand is impossible.**

```text
Input   Output
2 2 5   1
1 1 1   2
2 2 1   2
2 1 0   2
1 2 0   -1
1 2 1
```

The first demand needs one thread. The second is about two new threads, so it needs one more. The third joins the two groups, with two threads on each side. The fourth is already true and the fifth contradicts it.

## Understand The Problem

- A thread is a yes or no choice: dye it again or not.
- `f = 1` says the two choices differ, `f = 0` says they are equal.
- A rejected demand leaves everything as it was.

> **Note:** Threads that appear in no demand are never dyed, so they add nothing.

## Coming Up With The Solution

### Example 1: two small groups that join

Take demands (1,1,1), (1,2,1) and (2,3,1). The first group has warp 1 on one side and weft 1, 2 on the other: cost 1. The second group is warp 2 against weft 3: cost 1. Now (1,3,0) says warp 1 matches weft 3. The sides become 2 and 3, so the cost is 2.

**Why this example?** The join puts the groups together in one particular way, so the side counts must be matched correctly and not just added.

### Brute force

After each demand, search the whole graph, give every thread a side and add the smaller side of each group. With 50000 demands this is about 2.5·10^9 steps.

### Optimal

Think of a graph of threads where each demand is an edge that says equal or different. Inside one connected group, choosing for one thread fixes all the others, and there are only two ways. So the answer is the sum of the smaller side over all groups. Groups only join. Keep a union-find with the parity of every link and two counts per root. When two roots join, remove their two old costs, swap the smaller root's counts if the link says different, add them, and add the new cost. If both threads already have the same root, only check the parity.

## Writing The Solution

Read the input, call `redye`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chequered-cloth-threads-to-red-run]]

The time complexity is O((n + m + q) log(n + m)) and the extra space is O(n + m).

Common mistake: adding the two counts without swapping them when the groups join with opposite parity.

**Equal or different constraints leave one free bit per group, so pick the cheaper value of each bit.**
