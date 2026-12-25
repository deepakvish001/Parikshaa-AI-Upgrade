## Problem

**Rebuild the search tree from its register and print it with every card after both of its sides, or print -1.**

```text
Input           Output
6               2 6 5 10 12 8
8 5 2 6 12 10
```

8 is first, so it is the top. 5, 2 and 6 are smaller and form the left side, 12 and 10 the right side. The closing list is 2 6 5 10 12 8.

## Understand The Problem

- The register writes a card, then its left side, then its right side.
- The closing list writes left side, right side, then the card.
- Different codes give at most one search tree for a register.

> **Note:** A register can be impossible. The check must hold for every card above, not only for the top one.

## Coming Up With The Solution

### Example 1: a right turn that closes a door

Take 10 4 7 12. Card 4 goes left of 10. Card 7 is larger than 4, so 4 is popped and 7 goes to its right; now nothing below 4 may come. Card 12 pops 7 and 10 and goes right of 10. The closing list is 7 4 12 10.

**Why this example?** It has a right turn inside a left side, where two limits are alive one after the other.

### Brute force

Insert the codes one by one into a tree and compare its register with the given one. Sorted codes make one long chain, about 3 billion steps for 80000 cards.

### Optimal

The stack holds the cards that can still get a right side. A code smaller than the top goes to its left. A larger code pops all smaller cards, goes to the right of the last popped one and raises the lower limit to it. A code under the limit ends with -1. Then list the tree bottom-up without recursion.

## Writing The Solution

Read the input, call `rebuildShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-register-rebui-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only against the first code, or using recursion on a chain of 80000 cards.

**Turning right closes everything below that card, so one rising limit is enough.**
