## Problem

**Which wrapper collects the arguments of a function over several calls and runs it once there are enough?**

```text
Input   Output
3 5     wait
0 1 5   wait
1 1 2   12
2 1 1   wait
1 1 7   22
3 1 1
```

Function 1 holds only the number 5. It is used twice, with 2 and later with 7, and the two branches do not see each other.

## Understand The Problem

- `fn.length` says how many parameters `fn` has, so the wrapper needs no extra number.
- A printed `wait` means a function came back; it is stored and can be called again at any later time.

> **Note:** a call may bring no argument, one, or more than are needed.

## Coming Up With The Solution

### Example 1: two orders from one start

Take `k = 3` and the first piece 4. The waiting function A holds `[4]`. Calling A with 1 gives B with `[4, 1]`. Calling A with 9 gives C with `[4, 9]`; A still holds `[4]`. Calling C with 2 runs `fn`: `4 + 18 + 6 = 28`.

**Why this example?** if A had pushed into its own list, C would hold `[4, 1, 9]` and answer too early.

### Brute force

Keep a table of argument lists outside and copy a row by hand for every call. It works, but the learner and the caller must carry row numbers everywhere; a closure does that job for you.

### Optimal

A helper `collect(got)` returns a function of the new arguments. That function makes `all = got.concat(more)`. If `all.length >= fn.length` it returns `fn(...all)`, else `collect(all)`. `curry(fn)` is `collect([])`. Every waiting function is a new closure with its own `got`, which nobody changes, so reuse is safe.

## Writing The Solution

Read the input, call `curry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(q * k).

Common mistake: collecting into one shared array with `push`; the first use looks right and the second use of the same function is wrong.

**Do not change what a closure holds when someone may call that closure again.**
