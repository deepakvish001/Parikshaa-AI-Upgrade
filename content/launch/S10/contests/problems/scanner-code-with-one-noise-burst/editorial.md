## Problem

**Count the substrings that are the code with one block of at most G noise letters inside it.**

```text
Input      Output
abxcabbc   2
abc
2
```

`abxc` and `abbc` each keep `ab` in front and `c` at the back with one letter between. No other substring of length 4 or 5 does.

## Understand The Problem

- The length of a noisy read is between `m + 1` and `m + G`.
- Its front must match a prefix of `p` and its back the rest of `p`.
- Each pair of positions counts once, however many cuts fit.

> **Note:** Both parts need at least one letter. A start that matches nothing can never work, even if the end matches the whole code.

## Coming Up With The Solution

### Example 1: a repeated letter

Take `t = aaaa`, `p = aaa` and `G = 1`. A read has length 4. Head matches are capped at 2 and tail matches too, and 2 + 2 is at least 3, so the one substring counts once although two cuts explain it.

**Why this example?** With repeated letters many cuts fit one substring, which is exactly where counting cuts goes wrong.

### Brute force

Try every substring and every cut and compare the letters. With 200000 letters this is hopeless.

### Optimal

Let head[a] be how many letters of `p` match from position a, and tail[b] how many match backwards up to b, both capped at m - 1. A cut after k letters works exactly when m - tail is at most k and k is at most head. So some cut exists exactly when head and tail are both at least 1 and head + tail is at least m. Both values come from the Z-function, on the strings and on their reverses. Then move b from left to right, keep the allowed starts in a Fenwick tree indexed by head, and count those with head at least m - tail.

## Writing The Solution

Read the input, call `countNoisy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scanner-code-with-one-noise-bu-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: counting cuts instead of substrings, or letting one part be empty.

**Turn "some cut exists" into one inequality, then count pairs with a sweep.**
