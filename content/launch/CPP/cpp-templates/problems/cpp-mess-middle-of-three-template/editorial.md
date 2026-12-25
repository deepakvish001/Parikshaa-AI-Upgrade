## Problem

**Which single function returns the second of three values in order, for any type that has `<`?**

```text
Input               Output
3                   6
i 4 9 6             dal
w dal rice curd     13:0
t 13 0 8 30 20 15
```

In order, `4 9 6` becomes `4 6 9`, so the answer is `6`. The words become `curd dal rice`, so the answer is `dal`. The times become `8:30`, `13:0`, `20:15`.

## Understand The Problem

- The same function is called with three types, and one of them is declared after your code.
- Only `<` may be used on the values.

> **Note:** inside `middleOf` the letter `T` stands for whatever type the call uses.

## Coming Up With The Solution

### Example 1: a value smaller than the first two

Take `5 8 2`. Copy them into `x = 5`, `y = 8`, `z = 2`. Is `y < x`? No. Is `z < y`? Yes, so swap: `y = 2`, `z = 8`. Is `y < x`? Yes, so swap: `x = 2`, `y = 5`. The middle one is `5`.

**Why this example?** the smallest value started last and still found its place.

### Brute force

Write one function for `int`, one for `string` and one for times. The bodies are the same, so a mistake must be fixed three times, and here the third one cannot even be written before `Clock` exists.

### Optimal

Write the body once after `template <class T>`. When the program calls `middleOf(a, b, c)`, the compiler sees the type of `a`, `b` and `c`, and builds that version. This is called deduction. Three compare-and-swap steps sort three values, also when some are equal, and the second one is returned.

## Writing The Solution

Read the input, call `middleOf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: checking whether one value lies strictly between the other two; with `5 5 9` no value does.

**A template is one body with a blank for the type, and the call fills the blank.**
