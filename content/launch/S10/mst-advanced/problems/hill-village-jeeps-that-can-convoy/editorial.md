## Problem

**Count the pairs whose strength sum is at least the smallest steepness that connects them.**

```text
Input       Output
5 4         3
3 1 4 0 2
1 2 4
2 3 6
3 4 2
4 5 9
```

The pairs 1-2, 1-3 and 3-4 meet the need. Pair 2-3 is one short, and village 5 is cut off by a very steep road. The answer is 3.

## Understand The Problem

- Each pair has one needed number: the minimum over routes of the steepest road.
- That number is fixed by the minimum spanning forest.
- Pairs that are not connected never count.

> **Note:** The jeeps along the way do not add strength.

## Coming Up With The Solution

### Example 1: two small groups and one bridge

Take villages 1, 2 joined at 1 and villages 3, 4 joined at 1, strengths 5, 0, 3, 0, and a bridge of steepness 8 between 2 and 3. The pairs inside groups give 1-2 and 3-4. Across the bridge only 1-3 has sum 8. The answer is 3.

**Why this example?** The bridge gives four pairs the same need, and only the strong jeeps pass it.

### Brute force

Search the map once for every pair. There are 2 * 10^8 pairs, so this is impossible.

### Optimal

Sort roads and merge groups with a disjoint set. When a road of steepness `w` joins two groups, every cross pair needs exactly `w`. For each village `x` of the smaller group, count villages of the bigger group with strength at least `w - a[x]`. A village is in the smaller group at most 15 times, so there are few such counts. Groups are blocks of the merge order, so sort the counts by the needed strength and answer them with a Fenwick tree while adding strong villages.

## Writing The Solution

Read the input, call `convoyPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hill-village-jeeps-that-can-co-run]]

The time complexity is O(n log^2 n + m log m) and the extra space is O(n log n + m).

Common mistake: deciding a whole merge from the two strongest jeeps. Every pair has its own sum.

**Count each pair at the merge where it first connects.**
