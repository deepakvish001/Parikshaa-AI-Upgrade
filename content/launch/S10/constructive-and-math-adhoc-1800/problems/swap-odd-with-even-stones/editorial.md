## Problem

**Sort the stones with the fewest swaps, where each swap uses one odd and one even stone.**

```text
Input       Output
5           4
3 1 5 2 4   4 2
            3 5
            1 3
            4 1
```

For `3 2 1` the two odd stones must trade places, so the even stone 2 is borrowed and returned: 3 swaps.

## Understand The Problem

- Draw an arrow from each slot to the slot where its stone belongs; the arrows form cycles.
- A swap changes the number of cycles by exactly one.
- A one-kind cycle of length 2 or more cannot make any swap inside itself.

> **Note:** A fixed stone is a cycle of length 1 and needs nothing.

## Coming Up With The Solution

### Example 1: one odd pair and one even pair

Take `3 4 1 2`. Stones 1 and 3 form an odd cycle, stones 2 and 4 an even one. One swap between them makes a single cycle of four stones, which then needs 3 swaps: 4 in all. Fixing each pair alone with a helper would cost 3 + 3 = 6.

**Why this example?** It shows that two one-kind cycles of opposite kinds can help each other.

### Brute force

A breadth-first search over all rows finds the shortest list, but there are n! rows, so it works only near n = 8.

### Optimal

A mixed cycle of length L can be sorted with L - 1 allowed swaps: send home a stone whose neighbour in the cycle is of the other kind, while its own kind still has a second stone, so the cycle stays mixed. A one-kind cycle must first be joined to the other kind. Joining an odd one with an even one repairs both with one extra swap on top of the merge. A leftover one is joined to stone 1 or 2. The answer is (n - cycles) + 2 · max(odd cycles, even cycles).

## Writing The Solution

Read the input, call `sortStones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:swap-odd-with-even-stones-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: fixing every one-kind cycle separately, which wastes 2 swaps for each pair.

**A swap between two cycles joins them; use one join to repair two problems.**
