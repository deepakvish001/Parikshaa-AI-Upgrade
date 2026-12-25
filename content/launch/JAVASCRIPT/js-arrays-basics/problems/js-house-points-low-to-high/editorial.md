## Problem

**How do you sort numbers by value without touching the old array?**

```text
Input     Output
4         2 2 7 9
7 2 9 2   7 2 9 2
```

Four numbers go up in order with the repeated `2` kept, and the notebook is printed as written.

## Understand The Problem

- The first output line is your new array.
- The second line shows the old array, so sorting it in place is seen.

> **Note:** the default sort turns every number into text first.

## Coming Up With The Solution

### Example 1: numbers of different lengths

Take `30 4 100`. As text, `100` comes before `30` because `1` comes before `3`, so the default gives `100 30 4`. With `(a, b) => a - b` the answer for `4` and `30` is negative, so `4` goes first, and the result is `4 30 100`.

**Why this example?** the numbers have one, two and three digits, where text order and value order differ.

### Brute force

Count every value and walk the range from `-100000` to `100000`. It works because the range is small, but it is much more code.

### Optimal

Copy with `[...points]`, then call `sort` with `(a, b) => a - b`. A negative result puts `a` first, a positive one puts `b` first, and zero keeps them as they are.

## Writing The Solution

Read the input, call `lowToHigh`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: returning `a > b`: true and false become 1 and 0, so the function never says that `a` comes first.

**Numbers need a compare function, and `sort` changes what you give it.**
