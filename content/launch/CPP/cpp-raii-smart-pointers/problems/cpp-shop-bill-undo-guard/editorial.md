## Problem

**How do you make sure an unpaid bill puts everything back, however it ends?**

```text
Input   Output
2 2     failed 6
5 1     ok 4
1 2     3 1
1 1 2
2 2 3
2 2
1 1 2
2 2 1
```

The first bill takes 2 of item 1, then asks for 3 of item 2 where 1 is left. The exception destroys both objects and the 2 pieces return. In the second bill only the first object is paid.

## Understand The Problem

- Each `Bill` returns only its own lines, although both use one stock.
- A failed `take` must leave the stock and the bill's notes as they were.

> **Note:** paying one object says nothing about the other.

## Coming Up With The Solution

### Example 1: a cancelled bill

Stock is 9 and 9. One object takes 2 of item 1, the other 3 of item 2: the stock is 7 and 6. The program throws. Both destructors run and the stock is 9 and 9 again.

**Why this example?** no line of the program after the throw had to remember anything.

### Brute force

Write the return steps in the `catch` block. The program here is not yours, and every other way out of the block would need the same steps again.

### Optimal

The object keeps a list of the lines it took. `take` first checks, then removes, then notes. `pay` clears the list, so the destructor has nothing to return. C++ runs the destructor on every way out of the block, which makes the rollback automatic.

## Writing The Solution

Make one `Bill`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b * (k + n)) and the extra space is O(k).

Common mistake: noting the line before the check, so the failed line is given back although it was never taken.

**Undo by default, keep only on purpose.**
