## Problem

**Follow the stapling rule and report the final pile.**

```text
Input     Output
4 10      3
3 3 5 2   6 5 2
```

The two files of 3 pages make 6. Then 5 sits on 6 and 2 sits on 5. In both places the lower bundle is larger, so nothing more is stapled.

## Understand The Problem

- Stapling is checked only between the two top bundles.
- One new file can set off many staples in a row.
- Both conditions must hold: the order of the sizes and the capacity.

> **Note:** A bundle deeper in the pile never changes until everything above it has merged into its neighbour.

## Coming Up With The Solution

### Example 1: a chain from one large file

Take `c = 20` and files 7, 4, 2, 6. The pile is 7, then 7 4, then 7 4 2. When 6 arrives, 2 and 6 make 8. Now 4 is at most 8 and the total is 12, so 4 and 8 make 12. Then 7 and 12 make 19, which fits in 20. One bundle of 19 is left.

**Why this example?** It shows that a single check is not enough, and that the capacity is tested against the grown bundle.

### Brute force

After every file, look through the whole pile for a pair to staple. It gives the right pile, but costs about 5 billion checks for 100000 files that never merge.

### Optimal

Only the top can change, so keep the pile as a stack. Take the new file as `top`. While the bundle below is at most `top` and their total is at most `c`, pop it and add it to `top`. Push `top`. Every file is pushed once and popped at most once, so the work is linear.

## Writing The Solution

Read the input, call `finalPile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:staple-file-bundles-on-desk-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `if` in place of `while`, or keeping totals in a 32-bit number.

**When only one end changes, a stack does the work.**
