## Problem

**Do two nested records match under the office's rules?**

```text
Input            Output
3                SAME
A 2 n:NaN s:ab   SAME
A 2 n:NaN s:ab   DIFFERENT
n:5
b:5
n:0
n:-0
```

In the first pair both arrays have two items, NaN matches NaN and the strings are equal. In the second pair a number and a bigint hold the value 5. In the third pair only the sign of zero differs.

## Understand The Problem

- The order of items in an array matters.
- Only a number and a bigint may match across types.

> **Note:** `typeof []` is `"object"`, so use `Array.isArray` for arrays.

## Coming Up With The Solution

### Example 1: a record inside a record

Compare the arrays [1, [NaN]] and [1n, [NaN]]. The lengths are equal. The first items are a number and a bigint of the same value. The second items are both arrays of length one, and inside them NaN meets NaN. So the records match.

**Why this example?** it uses the recursion, the mixed rule and the NaN rule together.

### Brute force

Write each value as text with a tag for its type, such as a mark for numbers and another for strings, and compare the texts. It works, but the tags for -0, big values and nesting need care.

### Optimal

First the arrays: both must be arrays of equal length, then recurse on each position. Next the mixed pair: the number must pass `Number.isInteger`, must not be `-0`, and `BigInt(number)` must equal the bigint. This conversion is exact, while converting the bigint to a number rounds. Everything left is exactly what `Object.is` does.

## Writing The Solution

Read the input, call `sameRecord`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size) and the extra space is O(depth).

Common mistake: comparing the mixed pair with `==` or through `Number`, or using `JSON.stringify`, which cannot write a bigint and turns NaN into null.

**Decide every special case first, then let one built-in do the ordinary ones.**
