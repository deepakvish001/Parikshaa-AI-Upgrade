## Problem

**Build the cheapest connected network when every pair of stations has a formula cost.**

```text
Input       Output
5           40
1 8 3 6 2
7 2 4 9 5
```

With five stations there are ten pairs. Taking them from cheapest, and keeping each pair that joins two groups, picks costs 8, 9, 11 and 12, so the total is 40.

## Understand The Problem

- Every pair of stations is a possible ropeway, about 8 * 10^8 of them.
- The cost of a pair is the larger of the two direction needs.
- The total passes 32 bits.

> **Note:** Only the total is asked, not the ropeways.

## Coming Up With The Solution

### Example 1: two stations on opposite sides

Take loads a = 2, 9 and b = 8, 1. The difference a - b is -6 and 8. Going from the first needs 2 + 1 = 3, from the second 9 + 8 = 17. The cost is 17, and it is the sum with the start load of the station with the larger difference.

**Why this example?** It shows that the order of a - b decides which sum counts.

### Brute force

List every pair and run Kruskal. There are far too many pairs for 40000 stations.

### Optimal

In a round of Boruvka each group adds its cheapest ropeway to another group, and the number of groups at least halves. For station `i`, a partner `j` with `a[j] - b[j]` not larger than its own costs `a[i] + b[j]`; any other costs `a[j] + b[i]`. So sort by `a - b` once. Sweep from the left keeping the two smallest `b` from different groups, and from the right the two smallest `a`. One of the two is always from another group. Then join the groups and repeat.

## Writing The Solution

Read the input, call `ropewayCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-way-ropeway-stronger-motor-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping only one minimum, which is often the station's own group and then finds nothing.

**When a max splits into two cases by sorting, prefix minima replace the whole graph.**
