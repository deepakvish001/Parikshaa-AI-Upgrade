## Problem

**How do you build two linked stacks and move a node between them without making a new one?**

```text
Input    Output
4        1 0
1 1 11   2 0
1 1 12   moved 12
3 1      12
2 2      1 11
         0
         0
```

After two pushes pile 1 holds 12 over 11. The move takes the node of 12 to pile 2, and the pop there frees it. Pile 1 ends with 11, and after clearing no node is alive.

## Understand The Problem

- A move changes only pointers and sizes; no node is born or freed.
- Every node made must be given back by the end.

> **Note:** a move from an empty pile must leave both piles alone.

## Coming Up With The Solution

### Example 1: pouring one pile into the other

Push 1 and then 2 on pile 1, so it reads 2, 1. Move once: the node of 2 now heads pile 2. Move again: the node of 1 is linked in front of it, so pile 2 reads 1, 2. Pouring a pile reverses its order.

**Why this example?** it shows that moving is pop and push done with the same node.

### Brute force

Put the top at the tail of each list and walk to the end for every push, pop and move. It is correct but the cost of one operation grows with the pile.

### Optimal

The head of a linked list is the natural top. Push links a new node before the head. Pop saves the head, moves the head forward and frees the saved node. Move does the first half of pop on one pile and the second half of push on the other. Clear pops until nothing is left.

## Writing The Solution

Read the input, call `pile_move`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: overwriting the node's next before saving where the rest of the old pile starts.

**A node can change its owner by changing two pointers.**
