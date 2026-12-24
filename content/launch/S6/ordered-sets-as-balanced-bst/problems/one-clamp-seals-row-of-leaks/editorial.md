## Problem

**For each clamp, find the first open leak from x and remove every leak within w of it.**

```text
Input          Output
9              14 2
leak 10        10 1
leak 14        12 2
leak 30        -1 0
leak 15
clamp 12 5
clamp 0 4
leak 12
clamp 11 100
clamp 0 50
```

Open leaks are 10, 14, 15 and 30. `clamp 12 5` skips 10, starts at 14 and covers up to 19, so 14 and 15 go.

## Understand The Problem

- The clamp begins at the leak `p`, not at `x`.
- Both ends of the covered stretch count.
- A sealed point may be reported again and is then a new leak.

> **Note:** `p + w` can reach 2 * 10^9, so compare in a wider type where needed.

## Coming Up With The Solution

### Example 1: three clamps on five leaks

Leaks 2, 5, 6, 11, 20. `clamp 3 4` starts at 5 and reaches 9: it seals 5 and 6. `clamp 3 4` again starts at 11 and seals only that. `clamp 12 9` starts at 20 and seals one.

**Why this example?** The same order gives different places because the earlier leaks are gone.

### Brute force

Keep the leaks in a plain list and scan all of it twice for every clamp. With tens of thousands of open leaks this is billions of steps.

### Optimal

In an ordered set the covered leaks are consecutive. Take the lower bound of `x`; that key is `p`. Then erase it and move to the next, while the key is at most `p + w`. One clamp may erase many leaks, but every leak is inserted once and erased once, so all clamps together cost O(q log q). In Python a sorted list removes the whole slice at once.

## Writing The Solution

Read the input, call `fixLeaks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-clamp-seals-row-of-leaks-run]]

The time complexity is O(q log q) in all and the extra space is O(q).

Common mistake: erasing through an iterator and then using that same iterator. In C++ take the iterator that `erase` returns.

**A loop that only deletes what was once inserted is cheap in total.**
