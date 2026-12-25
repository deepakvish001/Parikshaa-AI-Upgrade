## Problem

**A bike's range grows with every zone visited; find the smallest starting range to get from `s` to `t`.**

```text
Input       Output
5 3 4       12
2 1 5 0 7   1
1 2 4       0
2 3 6       -1
4 3 20
1 4
3 1
2 2
1 5
```

For the order from zone 1 to zone 4 the three roads ask for at least 2, 3 and 12, so the answer is 12. From zone 3 only the road of length 6 matters, and it asks for 1.

## Understand The Problem

- A road can be used when its length is at most the current range.
- Packs are taken once, and the range never falls.
- The direction matters: going from `s` to `t` is not the same as from `t` to `s`.

> **Note:** The plain bottleneck path is not enough, because a detour over short roads can raise the range first.

## Coming Up With The Solution

### Example 1: a rich zone in the middle

Take packs 0, 100, 0, 0 on a line with roads 50, 60 and 90. From zone 1 the start needs 50. Zone 2 then gives 150, which covers 60 and 90. The answer is 50, although the longest road is 90.

**Why this example?** The longest road on the way is larger than the answer, so a bottleneck answer is wrong here.

### Brute force

For each order grow a set of zones by the shortest road that leaves it, raising the start value when needed. That is a full search per order.

### Optimal

Sort the roads and merge groups as Kruskal does, making a new node for each merge with the road's length. A rider who holds a whole group of total `S` can leave it through its parent of length `h` exactly when start + `S` is at least `h`. So every node `x` asks for `h - S`, at least 0. The rider climbs from `s` until the group holds `t`, so the answer is the maximum of these values below the common ancestor, on the side of `s` only. Binary lifting answers it fast.

## Writing The Solution

Read the input, call `minRanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-battery-packs-starting-r-run]]

The time complexity is O(m log m + (n + q) log n) and the extra space is O(n log n).

Common mistake: looking only at the final merge, or also at the side of `t`.

**When reach grows with what is collected, put the merges in a tree and take the worst step on the way up.**
