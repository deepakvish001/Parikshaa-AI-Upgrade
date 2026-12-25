## Problem

**Find the fewest swaps that put every child on one bench with their partner.**

```text
Input             Output
4                 2
1 3 7 8 4 5 2 6
```

Child 2 moves next to child 1, then child 3 moves next to child 4. Three benches were broken and two swaps repair all of them.

## Understand The Problem

- `seat` lists the children from seat 1 to seat 2m, and seats 2i-1 and 2i form one bench.
- The partner of an odd child is the next number, and of an even child the number before.
- Only the number of swaps is printed.

> **Note:** The pair may sit on any bench and in either order.

## Coming Up With The Solution

### Example 1: a ring of three benches

Take 2 3, 4 5, 6 1. Child 2 wants 1, so swap 1 with 3: the benches are 2 1, 4 5, 6 3. Child 4 wants 3, so swap 3 with 5: now 4 3 and 6 5. That is 2 swaps.

**Why this example?** All three benches are broken, but the last one repairs itself with the second swap.

### Brute force

Try every possible swap, then every swap after it, level by level, until all pairs sit together. The number of seatings explodes, so this works only for a handful of benches.

### Optimal

In a broken bench keep the left child and swap the partner into the right seat. This one swap finishes the bench for good. Think of benches as joined when they hold two partners: a joined group of k benches needs at least k-1 swaps, and the greedy uses exactly that. A position array gives the partner's seat at once, and you update it for both moved children.

## Writing The Solution

Read the input, call `fewestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-bench-partner-swap-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: printing half the number of broken benches. A long ring needs more. Another one is to update the position of only one child after a swap.

**Fix one seat for good with each swap, and keep positions up to date.**
