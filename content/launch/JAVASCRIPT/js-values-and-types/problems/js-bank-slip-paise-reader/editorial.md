## Problem

**Which slip texts are valid amounts, and what is each one and their total in exact paise?**

```text
Input   Output
5       1250
12.5    700
__7__   INVALID
1e3     -5
-0.05   INVALID
.5      TOTAL 1945
```

The slip `12.5` becomes 1250, the padded `7` becomes 700 and `-0.05` becomes -5. The other two have a wrong shape, so they add nothing.

## Understand The Problem

- Only spaces at the two ends are forgiven.
- One digit after the point means tens of paise.

> **Note:** `-0` is valid and prints as `0`, because a bigint has no negative zero.

## Coming Up With The Solution

### Example 1: a small negative slip

Take the text with spaces around -3.7. After trimming it is -3.7, which has a sign, one digit and one decimal digit. The paise part 7 becomes 70, the joined digits are 370, and the sign makes it -370.

**Why this example?** it shows trimming, padding and the sign in one go.

### Brute force

Read the characters one by one, remembering whether you are in the sign, the rupees or the paise, and reject on anything unexpected. It is correct but long.

### Optimal

Trim the text, then match the whole of it against a pattern anchored at both ends. The pattern gives the sign, the rupee digits and the paise digits. Pad the paise digits on the right to two, join them to the rupee digits and give the string to `BigInt`. No `Number` is ever made, so nothing is rounded. Negate at the end.

## Writing The Solution

Read the input, call `toPaise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * len) and the extra space is O(len).

Common mistake: trusting `Number` or `parseFloat` to say what is valid, or applying the sign only to the rupee part.

**Check the shape strictly first, then convert the digits without floating numbers.**
