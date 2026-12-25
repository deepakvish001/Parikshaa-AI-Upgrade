## Problem

**Count the entries that act as true in an `if`, and find the first one that acts as false.**

```text
Input       Output
1           3 3
4
true
"present"
0
1
```

`true`, `"present"` and `1` are truthy, so the count is `3`. The `0` is the third entry, so the second number is `3`.

## Understand The Problem

- Truthy does not mean equal to `true`; it means an `if` accepts it.
- The position counts from `1`, and `0` means no falsy entry.

> **Note:** an empty array and an empty object are truthy.

## Coming Up With The Solution

### Example 1: a short night

Take the entries `"no"`, `undefined` and `[]`. The word `"no"` is a non-empty string, so it is truthy. `undefined` is falsy and sits at position `2`. The empty array is truthy. The answer is `2 2`.

**Why this example?** two entries look like "no" to a person, yet JavaScript says yes to them.

### Brute force

You can compare each entry with `false`, `0`, `""`, `null` and `undefined` using `===`. It works for these, but the condition is long and forgetting a single value changes the answer.

### Optimal

Every value in JavaScript turns into `true` or `false` in a condition. The falsy ones form a short fixed list: `false`, zero, the empty string, `null`, `undefined` and `NaN`. Everything else is truthy, including every array and object, even an empty one. So write `if (entry)` and count. Remember the position the first time the condition fails.

## Writing The Solution

Read the input, call `tally`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(1).

Common mistake: comparing with `false` using `==`, which says `"0"` and `[]` are false although `if` accepts them.

**Know the short falsy list; all the rest is true.**
