## Problem

**How do you take turns over many iterators lazily and still close every one that is left open?**

```text
Input          Output
1              eggs 7 10 1 15 2
3 5            calls 2 2 2
list 1 7       opened 3
endless 10 5   closed 2 3
list 3 1 2 3   ok
```

The turns give 7, 10 and 1. Belt 1 then says done, belts 2 and 3 give 15 and 2, and the reader breaks, which closes the two open belts.

## Understand The Problem

- A belt is open from the moment it is opened until it says done or throws.
- Calling `next()` early is visible in the `calls` line.
- A `break` reaches the generator as `return` at its `yield`.

> **Note:** a belt whose last egg was just taken has not said done yet, so it is still closed.

## Coming Up With The Solution

### Example 1: a jam in the second belt

Belts: endless `2, 4, …`, then a jam after one egg 3. The turns give 2 and 3, then 4. The next call on belt 2 throws. Belt 2 leaves the list, the error leaves the loop, and `finally` calls `return` on belt 1 only.

**Why this example?** it shows which belt must not be closed.

### Brute force

Keep a done flag for every belt and pass over all of them in each round. With 1000 belts of which 999 are finished, each egg costs about 1000 looks.

### Optimal

Hold only the open iterators in an array and a turn index. Right before a `yield`, call `next` once. On done, remove that iterator without moving the index. If `next` throws, remove it and throw again. A `try` around everything, with a `finally` that calls `return` on what is left, covers the normal end, the early stop and the error.

## Writing The Solution

Read the input, call `roundRobin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L + k * k) and the extra space is O(k).

Common mistake: closing the belts after the loop instead of in `finally`; a `break` never gets there.

**Whoever opens iterators by hand must close them by hand.**
