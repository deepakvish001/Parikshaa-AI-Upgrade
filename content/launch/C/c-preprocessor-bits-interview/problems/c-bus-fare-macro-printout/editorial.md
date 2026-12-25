## Problem

**What do five lines print when their macros are pasted as bare text?**

```text
Input   Output
2 3 4   101 11 3 14 2
```

For 2, 3 and 4 the second line is `2 + 3 * 2 + 3`: only the middle part is multiplied, so it gives 11 and not 25.

## Understand The Problem

- The five expressions are expanded before anything is calculated.
- The answer can be negative, and `/` drops the fraction towards zero.

> **Note:** the macro never sees the value of `a + b`, only its letters.

## Coming Up With The Solution

### Example 1: a comparison with a 10 in front

Take `a` as 4 and `b` as 30. `10 + BIG(a, b)` turns into `10 + 4 > 30 ? 4 : 30`. The left side of `>` is 14. That is not more than 30, so the value is 30. The 10 has vanished from the result.

**Why this example?** `?:` binds more weakly than `+` and `>`, so the 10 joins the question and not the answer.

### Brute force

Expand each line on paper and add brackets one operator at a time, strongest first. It is slow but never wrong, and it is how to check yourself in an exam.

### Optimal

After expanding, the lines are `100 - a + b`, `a + b * a + b`, `a + b / 2`, `a + b * c` and `(10 + a > b) ? a : b`. Code them as they are, because C now reads them the same way the machine did.

## Writing The Solution

Read the input, call `printed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: putting brackets back without noticing, and so printing what the author meant.

**A macro is text replacement: expand first, calculate second.**
