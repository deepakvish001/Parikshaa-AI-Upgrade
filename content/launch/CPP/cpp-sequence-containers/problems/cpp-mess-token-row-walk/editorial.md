## Problem

**How do you total a part of a vector and find its highest value when you are given only two iterators?**

```text
Input          Output
4 3            60 50
50 -20 30 -5   -20 -20
1 3            0 none
2 2
3 2
```

Places 1 to 3 hold 50, -20 and 30, so the total is 60 and the highest is 50. Place 2 alone gives -20 twice. In the last part `first` and `last` are the same, so it prints `0 none`.

## Understand The Problem

- `first` stands on the first balance of the part.
- `last` stands one step after the final balance, so it is never read.
- `first == last` means the part is empty.

> **Note:** the function never needs the vector itself or any index.

## Coming Up With The Solution

### Example 1: a part where everyone owes

Take the part -6, -2, -8. It is not empty, so `high` starts at `*first`, which is -6. The walk adds -6 and keeps -6. Next it adds -2, and -2 is larger, so `high` becomes -2. Then it adds -8. Now `it` equals `last` and the loop stops. The line is `-16 -2`.

**Why this example?** every value is negative, so a highest value started at 0 would be wrong.

### Brute force

Visit each part one balance at a time, add it up and remember the largest. A part has at most 1000 balances and there are at most 1000 parts, so this is about a million steps and is fast enough.

### Optimal

An iterator is like a finger on one element. `*it` reads it, `++it` moves the finger, and two iterators are compared with `!=`. The standard marks a part as `[first, last)`: the start is inside and the end is outside. So the empty part is simply two equal iterators, and you must check it before reading `*first`.

## Writing The Solution

Read the input, call `readRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: starting `high` at 0, or reading `*first` before checking that the part has something in it.

**A range starts at `first` and stops just before `last`.**
