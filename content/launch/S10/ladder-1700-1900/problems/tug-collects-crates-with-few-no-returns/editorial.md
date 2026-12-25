## Problem

**Collect the most crates on a trip that uses at most `k` points of no return and ends at a runway.**

```text
Input          Output
6 6 1 2        12
1 2 3 4 9 20
4 5
1 2
2 1
2 3
3 4
1 5
4 6
```

Junctions 1 and 2 reach each other, so they cost nothing. One drop reaches junction 5, which has a runway.

## Understand The Problem

- A junction's crates are counted once.
- A taxiway is a point of no return only if you can never come back.
- The trip must end at a runway, so some rich parts are useless.

> **Note:** Inside a group of junctions that reach each other, everything is free to visit.

## Coming Up With The Solution

### Example 1: a loop and two exits

Junctions 1, 2 form a loop with 2 crates in all. From 2 a taxiway goes to junction 3 with 5 crates and a runway, and from 1 another goes to junction 4 with 8 crates and no runway. With k = 1 the answer is 7.

**Why this example?** It shows that the larger pile is useless without a runway.

### Brute force

Try every trip as a state of junction, visited set and drops. The set alone has 2^30000 choices.

### Optimal

Junctions that reach each other form one block, so the tug takes all of a block's crates for free. Between blocks every taxiway is a point of no return and no block can be reached twice. For each block keep the best total with at most `j` drops: its crates plus the larger of 0 if the block has a runway, and the value of a next block with `j - 1`. Tarjan's method finds blocks in an order where every next block is already done.

## Writing The Solution

Read the input, call `mostCrates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tug-collects-crates-with-few-n-run]]

The time complexity is O(k · (n + m)) and the extra space is O(k · n + m).

Common mistake: counting a drop for taxiways inside a loop.

**Shrink the loops first, then the graph has no cycles and a DP works.**
