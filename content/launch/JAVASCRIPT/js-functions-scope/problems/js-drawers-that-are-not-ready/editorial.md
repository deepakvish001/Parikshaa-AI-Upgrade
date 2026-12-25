## Problem

**How do you report the state of variables that may not be declared yet, and notice when each one opens?**

```text
Input     Output
2 4       later empty
let 7     empty* =0
var 0
check 1
step 1
step 2
check 1
```

At the first check drawer 1 is a `let` whose line has not run, so reading throws; drawer 2 is a `var`, which reads as `undefined`. After a step each, the first is declared and empty with a star, and the second holds 0.

## Understand The Problem

- A read can end in four ways: a ReferenceError, another error, `undefined`, or a value.
- `null`, `false`, `0`, `NaN` and the empty string are values.
- The star depends on the history of one watcher only.

> **Note:** a `let` without a value holds `undefined` once its line has run.

## Coming Up With The Solution

### Example 1: one drawer through time

A `let` drawer with value 12, watched by watcher 1. First check: the read throws, the word is `later` and the flag is set. One step: the line `let box;` runs, so the next check reads `undefined`, prints `empty*` and clears the flag. Another step: the assignment runs, and the check prints `=12` with no star.

**Why this example?** the star marks only the move out of `later`.

### Brute force

Save every word of the last check and compare the saved word with `later`. It needs the same memory, only as text instead of one flag.

### Optimal

`makeWatcher` creates an array of flags and returns a function that closes over it, so two watchers never share it. For each reader, `try` calls it and compares the value with `undefined` using `===`; `catch` looks at `instanceof ReferenceError`. Then set the star from the old flag and store the new one.

## Writing The Solution

Read the input, call `makeWatcher`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) per check and the extra space is O(d) per watcher.

Common mistake: catching every error as `later`, using `==` or `!value` for emptiness, or keeping the flags in one array outside the function.

**Before its line, a `let` is not `undefined`: it cannot be read at all.**
