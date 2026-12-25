## Problem

**For two values, say whether they are strictly equal, only loosely equal, or not equal.**

```text
Input   Output
3       same
5       loose
5       different
5
"5"
5
6
```

`5` and `5` are the same. `5` and `"5"` are only loosely equal. `5` and `6` differ.

## Understand The Problem

- `same` needs the same type and the same value.
- `loose` means a conversion was needed to make them equal.

> **Note:** the order of the two tests matters, because `==` is also true for strictly equal values.

## Coming Up With The Solution

### Example 1: a boolean at the gate

Compare `true` with `"1"`. The types differ, so `===` is false. For `==`, the boolean becomes the number `1`; then a number meets a string, so the string becomes `1`. Both are `1`, so the answer is `loose`. With `"true"` instead, the string has no number value and the answer is `different`.

**Why this example?** it shows that `==` goes through numbers and not through text.

### Brute force

You could write the conversion rules yourself for each pair of types and compare the results. It is long, and one forgotten pair, such as `null` with `0`, gives a wrong answer.

### Optimal

JavaScript already knows both rules. Ask `===` first and return `same` when it holds. Otherwise ask `==` and return `loose` when it holds. Otherwise return `different`. In real programs prefer `===`, because the conversions of `==` surprise people: `""` equals `0`, but `""` does not equal `" "`.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: guessing that `==` compares the text of both values, or that `null == 0` is true.

**`===` compares as they are; `==` converts first.**
