## Problem

**For each morning, pair up the listed pumps so that the hoses are as short as possible in total.**

```text
Input       Output
4 2         7
1 2 3       12
1 3 4
1 4 5
2 2 3
4 1 2 3 4
```

In the first morning the only route between 2 and 3 goes through 1 and has length 7. In the second morning each of the three tracks cuts off one pump, so each track carries one hose.

## Understand The Problem

- A morning lists `k` junctions, and `k` is even, so nobody is left over.
- Each pair lays its own hose, so a shared track is paid once per hose.
- Only the total length is printed, not the pairs.

> **Note:** The sum of all `k` is small, but `n · q` is not: you may not walk the whole tree for every morning.

## Coming Up With The Solution

### Example 1: a fork under a long track

Junction 1 has a track of length 100 to junction 3, and junction 3 has two short tracks to 4 and 5. Pumps are at 4, 5, 2 and 6, where 2 and 6 hang on 1. Below the long track there are two pumps. That is even, so no hose crosses it: pair 4 with 5 and 2 with 6.

**Why this example?** A careless pairing joins 4 with 6 and 5 with 2 and pays the long track twice.

### Brute force

Try every pairing and add the route lengths. With 20 pumps there are already more than 600000000 pairings, and a morning may list 30000.

### Optimal

Cut one track. If one side holds an odd number of pumps, at least one pair is split, so at least one hose crosses it. A best pairing never needs two hoses on a track: if two pairs used it, swapping partners would only shorten them. So the answer is the sum of lengths of the tracks with an odd side. The count below a track changes only at pumps and at their lowest common ancestors. Sort the pumps by entry time, add the lowest common ancestor of each two neighbours, and you have a small tree with fewer than `2k` nodes. Walk it from the last entry to the first, pass the counts up, and add the distance to the parent whenever the count is odd.

## Writing The Solution

Read the input, call `leastHose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pumps-paired-with-least-hose-run]]

The time complexity is O((n + Σk) log n) and the extra space is O(n log n).

Common mistake: pairing pumps that are next to each other in the walk order. It looks natural and can use one long track twice.

**For a smallest matching on a tree, ask only about the parity under each edge.**
