## Problem

**Count the pairs of start and length where the same line appears three times with `g` beats between copies.**

```text
Input         Output
1             2
ntaktaktakm
```

With `g = 1`, only `ta` from place 2 and `ak` from place 3 repeat three times.

## Understand The Problem

- The copies of a line of length `L` start `L + g` apart.
- The beats inside the two breaths can be anything.
- The same letters at another start are another triple.

> **Note:** The answer can be large for one repeated letter, near a billion, so a 64-bit total is safe.

## Coming Up With The Solution

### Example 1: a short line

Take `g = 0` and `sasasa`. For length 2 the copies start 2 apart, and `sa` `sa` `sa` fits from the first place. From the second place there is no room left. For length 1 nothing repeats three times in a row. The answer is 1.

**Why this example?** A longer line has few checkpoints, and this is where the speed comes from.

### Brute force

Try every length and every start and compare three copies. This is at least quadratic, far too slow for 80000 beats.

### Optimal

Fix the length `L` and let `d = L + g`. Mark the places 0, `L`, 2`L` and so on. A first copy of length `L` holds exactly one mark `c`, so count the triple there. The three copies then hold `c`, `c + d` and `c + 2d` at the same offset. Find how many beats agree forward from these three places, and how many agree backward, ending at them. Each is the smaller of two LCP queries, one on `s` and one on the reversed `s`. A start `i` is valid if it is after `c - L`, at most `c`, inside the backward match, and if the forward match reaches `i + L - 1`. That is one interval. The number of marks over all lengths is about `n / 1 + n / 2 + ...`, which is `O(n log n)`.

## Writing The Solution

Read the input, call `countThrice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tihai-endings-with-equal-breat-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: letting the start go to `c - L`. That start belongs to the previous mark and is counted twice.

**One mark per block turns a quadratic count into a harmonic sum.**
