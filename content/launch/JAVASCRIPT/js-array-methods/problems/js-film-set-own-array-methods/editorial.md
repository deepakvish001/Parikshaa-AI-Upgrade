## Problem

**How do you write `map`, `filter` and `reduce` yourself so that even the strange cases match?**

```text
Input             Output
3                 [3040,_,3092] calls=2
map 3 4 _ 9       97 calls=2
reduce 10 2 1 2   28 calls=1
first 3 _ 5 7
```

In sample 1, `map` calls `fn` twice and leaves index 1 empty. The `reduce` with 10 calls `fn` for both values. The `reduce` without a third argument takes 5, which is the first filled value, and calls `fn` once.

## Understand The Problem

- `calls=` shows that a hole must not reach `fn`.
- `undef` passes three arguments, so the start value really is `undefined`.

> **Note:** `arr.length` counts holes too, so loop over all indexes and test each one.

## Coming Up With The Solution

### Example 1: a shot list with gaps

Take `[_, 6, _, 2]` and a reduce that adds, with no third argument. Index 0 is a hole, so move on. Index 1 holds 6: it becomes `acc`. Index 2 is a hole. Index 3 calls `fn(6, 2, 3, arr)`, which gives 8. One call was made. With the same array, `map` would call twice and keep holes at 0 and 2.

**Why this example?** the first filled value is not at index 0, the usual place where code breaks.

### Brute force

Gather the filled indexes into a list first, then run each job over that list. It is correct, with one extra array for each call.

### Optimal

Each function is one loop from 0 to `length - 1` with the test `i in arr`. `myMap` starts from `new Array(arr.length)`, so untouched places stay holes. `myFilter` pushes kept values. `myReduce` looks at `arguments.length`: below 3 it searches for the first filled index, throws if there is none, and continues after it.

## Writing The Solution

Read the input, call `myReduce`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(L).

Common mistake: writing `if (init === undefined)`. A caller may pass `undefined` on purpose.

**Holes are skipped, and "not given" is a fact about the number of arguments.**
