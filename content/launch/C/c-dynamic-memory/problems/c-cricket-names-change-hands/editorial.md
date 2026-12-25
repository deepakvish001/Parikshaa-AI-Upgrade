## Problem

**Which functions move name cards between two piles without ever copying a name?**

```text
Input    Output
6        moved
1 ravi   ravi anu 2
1 anu    moved
2        anu - 2
6        held 0
3
6
```

The second card is moved to the pitch side, so the report shows `ravi` on the bench and `anu` on the other pile. Moving it back keeps two name blocks.

## Understand The Problem

- `moved` appears only if the very block arrives.
- A dropped card is freed; a moved card is not.
- Swapping changes which pile is which, not a single card.

> **Note:** after a move, the old slot still holds the pointer value, but it is outside `n` and must not be used.

## Coming Up With The Solution

### Example 1: one card, two piles

Push `om` on the bench. Move: the pitch side gets the pointer and the bench has 0 cards. Swap: the bench now has the card again. Report: `om - 1`. One block all along.

**Why this example?** the card changed piles twice without a single copy.

### Brute force

Carrying cards one by one through other piles gives the right order but costs all cards per swap; 50000 cards and 50000 swaps are billions of steps.

### Optimal

A move is one pointer written into the new list and one counter lowered. A swap exchanges three fields, which assigning the whole struct does. Free a block only when a card is dropped or at the end.

## Writing The Solution

Read the input, call `move_top`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: copying the name and freeing the old one: the text is right but it is a different block, and `main` says `copied`.

**To move is to hand over the pointer and forget it.**
