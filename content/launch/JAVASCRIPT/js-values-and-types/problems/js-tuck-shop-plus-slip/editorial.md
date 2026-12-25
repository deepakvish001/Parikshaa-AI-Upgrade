## Problem

**Find what left to right `+` prints for a slip, the true numeric total, and where the result turned into text.**

```text
Input           Output
2               3051 36 3
[10,20,"5",1]   9 9 0
[4,5]
```

In the first slip `10` and `20` are added to `30`. The string `"5"` turns the result into `"305"`, and `1` is glued after it. The true total is `36`.

## Understand The Problem

- `+` adds only when both sides are numbers.
- After the result is a string it stays a string.
- The true total needs every string turned into a number first.

> **Note:** `"007"` keeps its zeros as text, but counts as `7` in the total.

## Coming Up With The Solution

### Example 1: a mixed slip

Take `[6, 1, "2", 2]`. The first two are numbers, so the running result is `7`. Entry `3` is the string `"2"`, so the result becomes `"72"` and the position is `3`. The last entry is glued: `"722"`. As numbers the total is `6 + 1 + 2 + 2 = 11`.

**Why this example?** the same slip gives two very different answers, and both are needed.

### Brute force

Look for the first string by hand, add the numbers before it, then join the rest as text. It gives the right answer but you have to think about the special case where the first entry is already a string.

### Optimal

Let JavaScript do what the machine does: keep `shown = shown + next` and after each step check `typeof shown`. The first time it is `string`, remember the position. Keep a second variable for the total and add `Number(next)` to it, so digits in strings count as numbers. One walk over the slip is enough.

## Writing The Solution

Read the input, call `audit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting from `""`, which makes every slip text, or joining all entries, which forgets that early numbers are added.

**`+` joins as soon as one side is text, and the order of entries decides what was added before that.**
