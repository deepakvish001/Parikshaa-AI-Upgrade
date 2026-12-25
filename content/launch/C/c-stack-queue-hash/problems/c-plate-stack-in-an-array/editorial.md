## Problem

**How do you keep a pile of plates in an array, with safe answers for a full and an empty rack?**

```text
Input   Output
3 4     ok
1 7     ok
1 9     9
3       9
2       7
        1
```

Plate 7 goes in first and 9 lands on it. Peek reads 9 and keeps it, pop reads 9 and removes it, so only 7 is left in the copy and the size of the rack is 1.

## Understand The Problem

- The last plate pushed is the first one popped.
- A refused push or pop changes nothing at all.

> **Note:** a plate number can be 0 or -1, so the number itself cannot say "empty"; the return value does that.

## Coming Up With The Solution

### Example 1: filling a rack of two

Take a rack with cap 2. Push 3: it goes to item[0] and size becomes 1. Push 4: item[1], size 2. Push 5: size equals cap, so the answer is full and nothing is written. Pop: size drops to 1 and item[1], which is 4, is handed back.

**Why this example?** the refused plate 5 never appears, and the top after the pop is 3.

### Brute force

Keep the top at item[0] and move every plate one place on each push and pop. It works, but each operation costs as much as the number of plates.

### Optimal

Keep the bottom at item[0]. Then size is both the count and the index of the next free place. Push writes item[size] and adds one; pop subtracts one and reads item[size]; peek reads item[size - 1] and changes nothing. Copying the struct copies the array too, so the copy can be emptied safely.

## Writing The Solution

Read the input, call `rack_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per operation and the extra space is O(cap).

Common mistake: writing `size > cap` for the full check, which lets one extra plate in.

**Check for full before writing and for empty before reading.**
