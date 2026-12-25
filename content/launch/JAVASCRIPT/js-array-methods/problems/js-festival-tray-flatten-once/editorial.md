## Problem

**How do you turn each item of a tray into zero, one or two items while bundles stay tied?**

```text
Input   Output
3       3
S A1    A1
S R7    R7
S X2    ACK-R7
        old 0
```

`A1` gives one item, `R7` gives two and `X2` gives none, so the new tray has three items and there were no bundles.

## Understand The Problem

- A slip is added only for a loose `R` letter.
- A bundle is one item before and after.

> **Note:** only the first character of a code decides.

## Coming Up With The Solution

### Example 1: one bundle and one letter

Take the bundle `X1`, `C5` and the letter `R2`. The bundle is filtered to the array holding `C5`; the callback returns an array with that array inside, so one level is opened and the bundle survives. The letter returns `R2` and its slip. The result has three items.

**Why this example?** it shows why the bundle needs its own wrapping.

### Brute force

Use a loop and push into a result array, choosing per item what to push. It works, but the sealed tray offers no loop, and each case needs its own push.

### Optimal

`flatMap` calls your function for every item and joins the arrays it returns, in order. So return `[]` to drop an item, `[code]` to keep it, and `[code, slip]` to add a slip. For a bundle, first make a new array with `filter`, then return `[good]`: flattening removes the outer brackets only. Return `[]` when nothing is left. `filter` leaves the old bundle unchanged.

## Writing The Solution

Read the input, call `sortTray`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + K) and the extra space is O(n + K).

Common mistake: returning the filtered bundle itself. `flatMap` then spills its letters into the tray.

**To keep an array as one item of a `flatMap` result, wrap it once more.**
