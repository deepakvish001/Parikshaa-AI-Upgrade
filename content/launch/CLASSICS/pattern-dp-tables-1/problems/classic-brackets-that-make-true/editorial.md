## Problem

**Count the full bracketings of the line of votes that end in `T`, modulo `1000000007`.**

```text
Input   Output
T|T&F   1
```

In `T|T&F` the last rule is either `|` or `&`. With `&` last the value is `F`; with `|` last it is `T`.

## Understand The Problem

- `expr` holds `n` votes and `n - 1` rules, taking turns.
- A full bracketing fixes the complete order of work, so for `n = 3` there are two.
- With one vote the answer is `1` or `0`.

> **Note:** The count grows very fast, so only its remainder is printed. Two bracketings with the same values at every step still count as two.

## Coming Up With The Solution

### Example 1: an XOR line

Take `F^T^F`. If the first `^` is last, the right part `T^F` is `T`, and `F^T` is `T`. If the second `^` is last, the left part `F^T` is `T`, and `T^F` is `T`. Both give `T`, so the answer is 2.

**Why this example?** It needs both mixed cases of XOR: false with true, and true with false.

### Brute force

Build the value of every bracketing. With 200 votes their number has more than 100 digits, so this cannot finish.

### Optimal

Some rule is applied last. It splits the line into a left part and a right part that are bracketed on their own. So for each stretch keep `yes` and `no` counts. For a split with left counts `a, b` and right counts `c, d` there are `(a+b)(c+d)` pairs. AND gives `T` in `a*c` of them, OR in all but `b*d`, XOR in `a*d + b*c`. Solve short stretches before long ones.

## Writing The Solution

Read the input, call `yesWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-brackets-that-make-tru-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: keeping only the `T` count. XOR and OR also need to know how often a side is false.

**When the answer depends on the last operation, split there and count both outcomes.**
