## Problem

**How do you mask exactly-10-digit numbers and squeeze spaces with substitutions?**

```text
Input                     Output
2                         1 [call XXXXXXXX70 today]
call 9812345670   today   0 [fee id 123456789012]
fee id 123456789012
```

Line 1 loses the first eight digits of its number and two extra spaces. Line 2 holds 12 digits in a row, which is not a phone number.

## Understand The Problem

- Only digits next to a run make it longer; letters do not matter.
- The last 2 digits are kept.

> **Note:** the count is of hidden numbers, not of changed spaces.

## Coming Up With The Solution

### Example 1: a number glued to text

Take `id7001002003ok   now`. The ten digits after `id` have no digit on either side, so they become `XXXXXXXX03`, and the count is 1. Then the three spaces before `now` become one. The result is `idXXXXXXXX03ok now`.

**Why this example?** letters touch the number, which fools a word boundary.

### Brute force

Group the characters into runs of digits, spaces and others, then rewrite a digit run of length 10 and every space run. It is clear but long.

### Optimal

`re.sub` finds every match and writes the replacement. The pattern takes eight digits, then captures two. The lookbehind `(?<![0-9])` and lookahead `(?![0-9])` check the neighbours without consuming them. In the replacement, `\1` puts the captured digits back. `re.subn` returns the new text with the count. A second `sub` with ` {2,}` squeezes spaces.

## Writing The Solution

Read the input, call `tidy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length).

Common mistake: leaving out the lookarounds, so an account number of 12 digits gets partly masked.

**Say what may not stand beside the match, not only what is inside it.**
