## Problem

**Where does each member of a record sit, and how does a better order shrink it?**

```text
Input             Output
3                 24 16
tag char 1        weight 0
weight double 1   pin 8
pin int 1         tag 12
```

`tag` takes byte 0, `weight` must wait until byte 8, `pin` starts at 16, and 20 rounds up to 24. With `weight` first the record needs 16.

## Understand The Problem

- The type size decides where a member may start; the count only makes it longer.
- The end is rounded up too, so that the next record in an array also starts correctly.
- The sizes here are given by the statement; a real compiler may use others.

> **Note:** an array of 9 `char` still has alignment 1.

## Coming Up With The Solution

### Example 1: a small slip

Take `char`, `int`, `char`. The first byte is 0. The `int` cannot start at 1, so it starts at 4 and ends at 8. The last `char` is at 8, ending at 9, and the record rounds up to 12. With the `int` first the offsets are 0, 4 and 5, and the size is 8.

**Why this example?** the same three members cost four bytes less.

### Brute force

Step the position forward byte by byte until it fits. It is correct but walks over every padding byte.

### Optimal

Round a position up with `(pos + a - 1) / a * a`. Lay out once, then sort by alignment from large to small. Every member's size is a multiple of its alignment, so after this order no gap appears between members, only at the end. `qsort` does not promise to keep equal elements in order, so compare the written position as a second key.

## Writing The Solution

Read the input, call `layout`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by total size, which puts a long `char` array in front of an `int`.

**Order members by alignment, not by how big they are.**
