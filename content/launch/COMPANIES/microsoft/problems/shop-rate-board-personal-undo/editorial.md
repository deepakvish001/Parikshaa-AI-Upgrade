## Problem

**Build a rate board where each clerk can undo and redo only their own changes.**

```text
Input        Output
11           OK
SET 1 5 40   OK
SET 2 5 45   BLOCKED
UNDO 1       OK
UNDO 2       40
PRICE 5      OK
UNDO 1       NONE
PRICE 5      BLOCKED
REDO 2       OK
REDO 1       OK
REDO 2       2
WHO 5
```

Clerk 2 changed item 5 after clerk 1, so `UNDO 1` is blocked. Once clerk 2 undoes, clerk 1 can undo too.

## Understand The Problem

- A change is one successful `SET` or `REMOVE`.
- The board shows the latest active change of each item.
- Undo and redo follow the clerk's own order, but the item decides whether it is allowed.

> **Note:** A single global undo stack is wrong here: the two orders, per clerk and per item, are different.

## Coming Up With The Solution

### Example 1: one item touched by two clerks

Clerk 7 sets item 2 to 30, clerk 8 sets it to 35. `UNDO 7` is blocked. After `UNDO 8` the price is 30, and then `UNDO 7` leaves no price.

**Why this example?** It shows that the same command can fail now and work later.

### Brute force

Keep all active changes in one list and search from the end for the clerk's latest and the item's latest. With 120000 commands this takes billions of steps, too slow in any language.

### Optimal

Make a record for every change and let it point to the change below it on the same item. Each item keeps only its top record. Each clerk keeps a stack of done records and a stack of undone records. Undo works when the clerk's last done record is the top of its item. Redo works when the item's top is exactly the record it points to.

## Writing The Solution

Make one `PriceBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-rate-board-personal-undo-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: comparing prices instead of records. Two equal prices are still two different changes.

**Two orders of history need two structures: stacks per user and a chain per item.**
