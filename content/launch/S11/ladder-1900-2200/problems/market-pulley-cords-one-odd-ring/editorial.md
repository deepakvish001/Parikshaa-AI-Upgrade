## Problem

**Choose cords with the largest total so that each group has at most one ring, and only an odd one.**

```text
Input   Output
4 5     30
1 2 9
2 3 8
3 4 7
4 1 7
1 3 6
```

The offers 9, 8 and 7 are taken as a tree. The next 7 would close a ring of 4, so it is left out. The 6 joins stalls 1 and 3 and closes a ring of 3, so it is taken. The total is 30.

## Understand The Problem

- A group of stalls with a ring has as many cords as stalls.
- A group without a ring has one cord less than stalls.
- Two cords between one pair are a ring of 2.

> **Note:** A group that has its ring can still grow, by joining a group that has none.

## Coming Up With The Solution

### Example 1: a square with a diagonal

Take 4 stalls with cords 1-2 (5), 2-3 (5), 3-4 (5), 4-1 (5) and 2-4 (1). The first three form a path. The fourth would make a ring of 4, so it is skipped. The diagonal 2-4 closes a ring of 3, so it is kept. The total is 16.

**Why this example?** The greedy rejects a rich cord and later takes a cheap one, only because of parity.

### Brute force

Try all sets of offers and check every group. With 30000 offers this is impossible.

### Optimal

The allowed sets behave like forests: they form a matroid, so taking offers from the richest down and keeping each one that stays allowed gives the best total. To test a cord, keep a disjoint set union that stores, for every stall, its colour parity towards the group root, and a flag for the ring. Inside one group a cord is allowed only if there is no ring yet and both ends have the same parity, which makes the ring odd. Between two groups it is allowed unless both have a ring.

## Writing The Solution

Read the input, call `bestCords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:market-pulley-cords-one-odd-ri-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: building only a spanning forest, or accepting any ring and losing the parity check.

**When the allowed sets are a matroid, sort and take greedily.**
