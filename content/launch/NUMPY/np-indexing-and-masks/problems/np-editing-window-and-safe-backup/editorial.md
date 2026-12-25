## Problem

**How do you get one array that writes into the reel and another that stays as it was?**

```text
Input       Output
1           1 12 13 14 5
5 2 4 10    2 3 4
1 2 3 4 5
```

The window covers frames 2, 3 and 4. Adding 10 to it changes those three places of the reel, so the reel reads 1, 12, 13, 14, 5. The backup has its own memory and still reads 2, 3, 4.

## Understand The Problem

- Frame numbers start at 1, but indexes start at 0, so the slice begins at `l - 1`.
- The stop of a slice is not included, so `r` itself is the right stop.

> **Note:** the backup must be taken before the program changes the window.

## Coming Up With The Solution

### Example 1: a window of two frames

Take a reel 5, 6, 7, 8 with l = 3, r = 4 and d = 1. The slice from index 2 to 4 is a view of 7 and 8. Its copy is a new array with 7 and 8. When 1 is added to the view, the reel becomes 5, 6, 8, 9 and the copy stays 7, 8.

**Why this example?** it shows one change travelling to the reel and not to the copy.

### Brute force

With plain lists you would copy the chosen values into a second list and then update the reel position by position. It works, but a list slice is always a copy, so there is no window you can write through.

### Optimal

A basic NumPy slice such as `reel[l - 1:r]` creates a new array object that looks at the old memory. That is the window. Calling `.copy()` on it allocates fresh memory and copies the values, so that array is the backup. Only the backup costs time in proportion to its length; making the view is free.

## Writing The Solution

Read the input, call `open_window`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r - l + 1) and the extra space is O(r - l + 1).

Common mistake: thinking that a slice is safe to keep as a backup, as it is for a Python list; in NumPy it changes whenever the original changes.

**A slice looks at the same data, and only a copy owns its data.**
