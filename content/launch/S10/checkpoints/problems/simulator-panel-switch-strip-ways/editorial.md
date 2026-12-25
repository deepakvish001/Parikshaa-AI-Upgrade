## Problem

**Count the sets of strip switches that build the target pattern.**

```text
Input   Output
3 5     4
110
1 2
1 1
2 2
3 3
2 3
```

The five switches give four points and five edges in one group, so there are 2^(5 - 4 + 1) = 4 sets.

## Understand The Problem

- Flipping a switch twice does nothing, so a set of switches is all that matters.
- Strips may repeat, and repeated strips are different switches.
- The empty set is a valid answer for an all-off target.

> **Note:** A switch changes many lamps but only two neighbouring differences. That is the whole trick.

## Coming Up With The Solution

### Example 1: a strip made from two smaller ones

Take 2 lamps, target `11`, and switches (1,1), (2,2), (1,2). Padding gives 0 1 1 0, so points 0 and 2 need an odd number of switches and point 1 an even one. The switches join points 0-1, 1-2 and 0-2. There is one group with two odd points, so it works, and there are 2^(3 - 3 + 1) = 2 sets: the long switch alone, or both short ones.

**Why this example?** It shows one spare switch, which doubles the number of answers.

### Brute force

Try all 2^m sets and flip lamps. With 60000 switches this is impossible; even Gaussian elimination is too slow.

### Optimal

Add an off lamp before lamp 1 and after lamp n, and look at the n + 1 places where neighbours meet. A place is odd if its two lamps differ. Switch (l, r) flips exactly places l - 1 and r, so it is an edge. We need a set of edges whose degrees have the wanted parity. A group with an odd number of odd places is impossible. Otherwise a spanning tree fixes its edges for any choice of the other edges, so the count is 2 to the power m - (n + 1 - groups). A disjoint set finds the groups and their parity.

## Writing The Solution

Read the input, call `countChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:simulator-panel-switch-strip-w-run]]

The time complexity is O((n + m) log n) and the extra space is O(n).

Common mistake: forgetting to print 0 when one group has odd parity, or using m - n as the power.

**Strip flips become edges after taking differences.**
