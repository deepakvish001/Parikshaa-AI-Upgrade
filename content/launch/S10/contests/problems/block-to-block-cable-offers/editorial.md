## Problem

**Connect all villages as cheaply as possible from offers between two blocks.**

```text
Input       Output
5 3         12
2 3 3 4 1
1 2 4 5 5
1 5 1 5 9
```

The offer of price 1 makes one group of villages 2 to 4. The offer of price 5 covers villages 1, 2, 4, 5, so only two of its cables are needed.

## Understand The Problem

- One offer stands for very many cables of one price.
- Villages outside both blocks are not touched.
- The total can pass 32 bits.

> **Note:** A block inside an offer need not have its own cables; it is connected through the other block.

## Coming Up With The Solution

### Example 1: two far blocks

With the single offer 1 2 4 5 3, cables 1 to 4, 1 to 5 and 2 to 4 join villages 1, 2, 4, 5 for 9 rupees. Village 3 is not in any block, so the answer is -1.

**Why this example?** It shows that the villages between the blocks stay out.

### Brute force

List every cable of every offer and run the usual greedy by price. There can be hundreds of trillions of cables.

### Optimal

Kruskal takes cables from cheap to dear. All cables of one offer together connect every village of both blocks, so at price w these villages become one group, and each merge costs w. To do the merges, join i with i + 1 inside each block, then join a with c. A neighbour pair joined once stays joined, so a second union-find points to the next pair that is still open. Each pair is handled once.

## Writing The Solution

Read the input, call `cheapestNetwork`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:block-to-block-cable-offers-run]]

The time complexity is O(q log q + (n + q) α(n)) and the extra space is O(n + q).

Common mistake: walking over the whole block for every offer, or filling the gap between the blocks.

**When an edge set is huge, ask only which groups it makes.**
