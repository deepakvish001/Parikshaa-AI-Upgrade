## Problem

**Run a pile that can give up its top, heaviest or lightest pallet, and report each weight.**

```text
Input   Output
8       9 2 9 5
put 5
put 9
put 2
put 9
heavy
light
top
top
```

The two 9s are tied, and heavy takes the upper one. light takes the 2, top takes the remaining 9, and the last top takes the 5.

## Understand The Problem

- `put` adds on top and prints nothing.
- Removing from the middle keeps the order of the others.
- Ties go to the top for heavy and to the bottom for light.

> **Note:** The arrival number of a pallet tells which of two pallets is higher, because the order never changes.

## Coming Up With The Solution

### Example 1: a removal that leaves a stale entry

Put 3, then put 7. heavy takes the 7, but its number is still on the stack. The next top must first drop that dead number, and then it takes 3.

**Why this example?** It shows that a structure may hold pallets that are already gone.

### Brute force

Keep a list and search it for every heavy or light. With 25000 pallets and 25000 searches this is over 6 · 10^8 steps.

### Optimal

Number the pallets as they arrive. Push each number on a stack and on two heaps ordered by weight and then number. To remove, look at the matching structure, discard numbers marked gone, take the first live one and mark it. Every number is discarded at most once from each structure, so the total is O(q log q). A live count is not needed: after cleaning the stack, an empty stack means an empty pile.

## Writing The Solution

Read the input, call `palletPile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pallet-pile-heavy-light-top-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: discarding only one dead entry with `if` when several may be stacked up.

**When several structures share items, delete lazily and clean only the top.**
