## Problem

**How do you design a register whose lists of owned titles can be merged without copying any title?**

```text
Input       Output
8           bala 3 gita maps 5
1 asha      asha 0 - - 5
1 bala      held 0
2 0 gita
2 0 atlas
2 1 maps
4 0 1
6 1
6 0
```

Asha's list of two is longer than Bala's one, so it comes first and `maps` is appended. The report shows first `gita`, last `maps`. Two names and three titles make five string blocks.

## Understand The Problem

- Every name and title has exactly one owner at every moment.
- A transfer changes owners only; the number of strings stays the same.
- Leaving frees the titles, the list and the name.

> **Note:** after a transfer `from` may still have a list block, with size 0; it is reused or freed later.

## Coming Up With The Solution

### Example 1: a pass back and forth

Member 0 has `x` and `y`, member 1 has none. Transfer 0 to 1: the list of 0 is longer, so the two lists are exchanged and nothing is appended. Transfer 1 to 0: exchanged again. No string moved in memory.

**Why this example?** handing a long list to an empty one costs the same as handing over one book.

### Brute force

Copying every title on a transfer is correct but costs as many new blocks as there are books; with 50000 books passed 50000 times that is billions.

### Optimal

Grow the member table and each list by doubling. Borrow copies the title once. A transfer first exchanges lists if the source is longer, then appends the source's pointers. A pointer moves to a list at least twice as long as before it can move again, so all transfers together are cheap.

## Writing The Solution

Read the input, call `reg_transfer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) in all and the extra space is O(n).

Common mistake: freeing a title in two places, or forgetting the titles of a member who leaves; the held count at each report shows it.

**Decide for every block who owns it, and a transfer becomes a change of pointers.**
