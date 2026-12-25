## Problem

**How do you pack a whole order or leave every tray exactly as it was?**

```text
Input       Output
2 2         PACKED 3
5 3         SHORT tray 2 by 3, back 2
2 1 2 2 1   3 2
2 1 2 2 5
```

The first order succeeds and leaves 3 and 2 pieces. The second takes 2 from tray 1 and then needs 5 from tray 2, so it is short by 3 and the 2 pieces return.

## Understand The Problem

- The checks run line by line, on the counts left by the earlier lines.
- `back` counts only the pieces that this order had already taken.

> **Note:** a failed line itself takes nothing.

## Coming Up With The Solution

### Example 1: a bad third line

Trays hold 5 and 5. An order asks 4 from tray 1, 4 from tray 2, then `-1` pieces. After two lines the trays hold 1 and 1 and `done` is 2. The third line throws `BadQtyException`. `finally` sees `ok` false, adds 4 to each tray and records 8 pieces back.

**Why this example?** the exception left the loop, yet the trays were restored before anyone caught it.

### Brute force

Copy the whole `stock` array before every order and copy it back on failure. It is correct, but it costs `n` steps for an order of one line and hides which lines were really done.

### Optimal

A small hierarchy lets one caller treat all order errors as `OrderException`, while `catch (NoTrayException | BadQtyException e)` handles two kinds with the same code. Inside `book`, count the finished lines. Set `ok = true` only after the loop. `finally` runs on return and on throw, so it checks `ok` and reverses just the finished lines.

## Writing The Solution

Read the input, call `book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total lines + q) and the extra space is O(1).

Common mistake: checking all lines first and then taking them. Two lines on the same tray each pass alone and together drive the tray below zero.

**A finally block runs always; a flag tells it whether there is anything to undo.**
