## Problem

**How do you join two sorted chains into one, with express letters first on equal rounds?**

```text
Input     Output
3 1 4 6   1 4 4 5 6
2 4 5     1 4 2 5 3
```

Round 1 is only in the morning chain. Round 4 is in both, so tag 4 from the express chain goes before tag 2. Then round 5 from express, then round 6.

## Understand The Problem

- Both chains are already sorted by `round`.
- Tags show which letter is where, so the tie rule is visible in the output.
- An empty chain is simply `NULL`.

> **Note:** no new node is made; the old nodes are only linked differently.

## Coming Up With The Solution

### Example 1: a tie at the front

Morning holds rounds 2, 3 and express holds 2. The fronts are both 2, and express wins the tie, so its node becomes the head. Express is now empty, so the whole morning chain, 2 then 3, is attached with one assignment.

**Why this example?** it shows the tie rule and the end of one chain together.

### Brute force

Put every node in an array, sort by round with express first on ties while keeping each chain's order, and link again. It ignores that the chains are sorted and needs extra memory.

### Optimal

The next letter of the answer is always one of the two front nodes. Keep `struct node **end`, the link that is waiting for a node. If the morning round is strictly smaller, write the morning node there and move along the morning chain; otherwise take the express node. Move `end` to the chosen node's `next`. When one chain runs out, the other is already sorted and linked, so one assignment attaches it. The work is linear.

## Writing The Solution

Read the input, call `join_chains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: using `<=` in the comparison, which puts the morning letter first on a tie.

**A pointer to the last link removes the special case for the first node.**
