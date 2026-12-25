## Problem

**Change each token to the other form, numeral or number.**

```text
Input   Output
2       14
XIV     LIX
59
```

`XIV` is 10 - 1 + 5 = 14. The number 59 takes `L` for 50, then `IX` for 9.

## Understand The Problem

- A token that starts with a digit is a number.
- Six pairs subtract; every other letter adds.
- Values are from 1 to 3999.

> **Note:** One rule reads every correct numeral, and one table writes every number.

## Coming Up With The Solution

### Example 1: the number 1944 and its numeral

1944 takes `M` (944 left), `CM` (44 left), `XL` (4 left), `IV`. The numeral is `MCMXLIV`. Reading it back: 1000 - 100 + 1000 - 10 + 50 - 1 + 5 = 1944.

**Why this example?** It uses three different subtractive pairs, so a missing table entry would show.

### Brute force

List all 3999 numerals by gluing the parts for thousands, hundreds, tens and ones, then search. It works here but needs you to type forty strings.

### Optimal

For reading, walk the letters; if the next letter is worth more, subtract, else add. For writing, go through the table from 1000 to 1 and use each value while it still fits. Both take constant time.

## Writing The Solution

Read the input, call `convert`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-roman-numbers-on-film-run]]

The time complexity is O(1) per token and the extra space is O(1).

Common mistake: leaving `CD` and `CM` out of the table, or using each value only once, so that 3 becomes `I`.

**Put the subtractive pairs in the table and the greedy choice does the rest.**
