## Problem

**How do you describe work on two answers that have not arrived yet, without waiting for them?**

```text
Input    Output
2        L wait
20 2 D   LPFS due 25
9 4 C    P wait
         PLFS clear
```

Days arrive first, so only `late` can run and the slip is not ready. The category then lets `perDay`, `fine` and `print` run.

## Understand The Problem

- A step runs as soon as its own input exists, not when everything exists.
- `fine` cares which argument is which.
- `slip` must return before any answer comes.

> **Note:** the letters show the order, so each step must hang on exactly its input.

## Coming Up With The Solution

### Example 1: category first

Take 18 days and category 3, category first. `perDay` runs at once and gives 7; the combined future still waits. Then days arrive: `late` gives 4, `fine` sees 4 late days at 7 rupees with the first free and returns 21, and `print` makes `due 21`. The letters are `P`, then `PLFS`.

**Why this example?** it shows that the arrival order changes the log but not the money.

### Brute force

Call `join()` on both futures and then do the four steps in a row. The money is right, but the caller is blocked, and here the caller is the one who will complete the futures, so nothing ever happens.

### Optimal

`days.thenApply(desk::late)` and `category.thenApply(desk::perDay)` give two new futures. `thenCombine` on the first, with the second, calls `desk::fine` with late days first and price second. A final `thenApply(desk::print)` gives the text. Without the `Async` forms each step runs on the thread that completed its input.

## Writing The Solution

Make one `Slips`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per request and the extra space is O(1).

Common mistake: combining in the other direction, which swaps the two numbers of `fine`.

**Say what to do with a value, do not wait for it.**
