## Problem

**After choosing a reading direction and removing one letter, what is the smallest word?**

```text
Input   Output
2       abc
abdc    ab
cab
```

In `abdc` the first letter bigger than its next one is `d`, so `abc` remains. In `zzy` reading backwards starts with `y`, which beats any word starting with `z`.

## Understand The Problem

- Exactly one letter must go, even if the code is already in order.
- The two directions are separate choices; only their best results are compared.

> **Note:** the codes are long, so only a few new strings may be built.

## Coming Up With The Solution

### Example 1: a code that is better backwards

Take `decca`. Forwards, `d` and `e` rise, then `e` is above `c`, so remove `e` and get `dcca`. Backwards it reads `acced`. There `e` is the first letter above its next one, so remove it and get `accd`. `accd` comes before `dcca`, so it is the answer.

**Why this example?** the first letter of the result matters most, and reversing changed it.

### Brute force

For both directions, delete each position with `deleteCharAt` and keep the smallest by `compareTo`. Each try copies the whole code, about `10^10` steps for a code of `200000` letters.

### Optimal

All results have the same length, so the first differing letter decides. Removing position `i` keeps the letters before `i` and moves `code.charAt(i + 1)` into place `i`. That helps as early as possible at the first `i` where the letter is larger than the next. If there is none, remove the last letter. Do this once for the code and once for a reversed copy, then compare the two.

## Writing The Solution

Read the input, call `shortest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `reverse()` on the only builder and then expecting it to still hold the old order.

**`reverse` and `deleteCharAt` change the builder; keep a copy of what you still need.**
