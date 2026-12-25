## Problem

**How do you take a view that walks back from position r in jumps of k and stops at position l?**

```text
Input                     Output
1                         3 16 14 12
8 2 7 2                   10 11 1012 13 1014 15 1016 17
10 11 12 13 14 15 16 17
```

The walk starts on position 7, moves to 5 and then to 3. The next jump would land on position 1, which is below l = 2, so the pick is 16, 14 and 12 and only these are stamped.

## Understand The Problem

- Position `r` is always the first one picked.
- Position `l` is picked only when `r - l` is a multiple of `k`.

> **Note:** the jumps are counted from the right end, not from the left.

## Coming Up With The Solution

### Example 1: reaching the first position

Take a belt 4, 5, 6, 7, 8 with l = 1, r = 5 and k = 2. The part from 1 to 5 is the whole belt. Stepping by -2 gives positions 5, 3 and 1, so the codes are 8, 6 and 4. A stop written as l - 2 would be -1 here and give nothing.

**Why this example?** it shows the case where the obvious stop breaks.

### Brute force

A loop starts at r and subtracts k while the position is at least l. It is correct and easy to read, but it visits one position at a time and it gives a list of numbers, not a window into the belt.

### Optimal

One slice `belt[r - 1:l - 2:-k]` works when l is at least 2, but with l = 1 the stop turns into -1, which NumPy reads as the last index. Slicing twice avoids the special case: `belt[l - 1:r]` fixes the two ends, and `[::-k]` walks that part from its last element. A slice of a view is still a view of the belt.

## Writing The Solution

Read the input, call `walk_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: writing the stop as `l - 2` and testing only with `l` larger than 1.

**Fix the range first and reverse it afterwards, and the negative stop never appears.**
