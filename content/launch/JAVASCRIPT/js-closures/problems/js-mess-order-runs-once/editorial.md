## Problem

**How do you wrap a function so that it runs only on its first call?**

```text
Input    Output
2 3      140 1
10 0     140 1
1 3 50   80 2
1 9 90
2 2 40
```

The first press on counter 1 computes `140`, so one function has run. The second press returns `140` again. Counter 2 then computes `80`, and two have run.

## Understand The Problem

- Later presses may carry other numbers; they are ignored.
- Each counter remembers its own bill.
- A bill can be `0` or negative.

> **Note:** the wrapper decides by a flag, never by the value.

## Coming Up With The Solution

### Example 1: a free plate

A counter has charge `100`. The first press has `4` plates at `25`, so the bill is `0`. The wrapper sets `done` to `true` and stores `0`. The next press has `6` plates. `done` is `true`, so `fn` is skipped and `0` comes back again.

**Why this example?** a check such as `if (!result)` would have run the billing again here.

### Brute force

A table from counter number to first bill, checked before every computation, gives the same answers in one step per press. It works only because the program knows the counter numbers; a wrapper works for any function.

### Optimal

`once` takes a function and returns a function. Inside `once`, declare `done` as `false` and an empty `result`. The returned function takes `...args`. If `done` is `false`, it sets `done` to `true`, calls `fn(...args)` and saves the answer. In every case it returns `result`. Both variables are created anew by each call of `once`, so every counter has its own pair, and nothing outside can reset them.

## Writing The Solution

Read the input, call `once`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: keeping the flag outside `once`, so the first counter blocks all the others.

**Remember the fact that it ran separately from what it returned.**
