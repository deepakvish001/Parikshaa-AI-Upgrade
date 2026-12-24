## Problem

**Follow the promotions after desk 1 empties and report the final empty desk and all the years.**

```text
Input                Output
7                    6
30 12 20 9 8 15 11   20 12 15 9 8 0 11
```

Under desk 1 are 12 and 20, so 20 moves up and desk 3 is empty. Under it are 15 and 11, so 15 moves up. Desk 6 is empty and has nothing below.

## Understand The Problem

- `years` is stored by desk number, and the desks under desk `i` are `2i` and `2i + 1`.
- Only one person moves at each step, so only one path changes.
- With one desk, nobody moves and desk 1 stays empty.

> **Note:** This is not the usual removal from a heap, where the last item fills the top. Here the last desk may stay full and the gap can be anywhere at the bottom.

## Coming Up With The Solution

### Example 1: a tie at the top and a desk with one person under it

Take years 8, 6, 6, 5, 2. Desks 2 and 3 tie, so desk 2 moves up. Under desk 2 are desks 4 and 5 with 5 and 2, so desk 4 moves up. Desk 4 is empty: the result is 6, 5, 6, 0, 2.

**Why this example?** It shows the tie rule, and that the last desk does not have to empty.

### Brute force

Write the whole path of the gap from the old values first, then copy each value one step up. It needs a second list and a second pass.

### Optimal

The next empty desk is the child that moved. So keep one index: find its larger child, copy that value up, and go to the child. When there is no child, write 0. The tree is only about 17 levels deep for 100000 desks.

## Writing The Solution

Read the input, call `fillChairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:empty-chair-moves-down-office-run]]

The time complexity is O(log n) for the moves, O(n) to read and print and the extra space is O(1) beyond the list.

Common mistake: taking the right child on a tie, or pasting the usual removal that moves the last item to the top.

**Read the movement rule of the story before using a routine you remember.**
