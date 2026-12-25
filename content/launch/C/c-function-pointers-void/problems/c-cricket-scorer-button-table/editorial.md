## Problem

**How do you keep four buttons as data, so that a name picks the function to run?**

```text
Input    Output
3        run undo boost best
run 10   10
run 5    15
undo 3   12
```

Two `run` presses give 10 and 15, and `undo 3` brings the score to 12.

## Understand The Problem

- The first output line comes from your array, so its order and its end mark matter.
- Only the exact name presses a button.
- Three buttons have a limit on the result.

> **Note:** an unknown name changes nothing.

## Coming Up With The Solution

### Example 1: names that only look alike

After `run 4`, the word `runs` arrives. `strcmp` says it differs from `run`, so no button matches and `?` is printed. The score is still 4, and `best 3` keeps 4.

**Why this example?** a comparison of the first three letters would have pressed `run`.

### Brute force

An `if` for every name with the rule written inside works for four buttons. Every new button then needs another branch in the reading loop, and the list of names must be typed again.

### Optimal

Each element of `buttons` holds a name and the address of a function of type `int (*)(int, int)`. `findButton` walks the array until the name is NULL, compares with `strcmp` and returns the element's address. The caller runs `b->apply(score, x)`. A new button is one more line in the array. In `boost`, convert to `long long` before multiplying.

## Writing The Solution

Read the input, call `findButton`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: comparing names with `==`, which compares addresses, or with `strncmp`, which accepts longer words.

**A table of names and function pointers turns code into data.**
