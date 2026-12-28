## Problem

**Say how uneven the print of an overlapping stamp is, and for which steps it would be perfectly even.**

```text
Input         Output
2             2 2 10 2
1 3 2 4 1 2   1 2 6 2
1 2 1
1 3 2 4 1 2
1 1 1
```

With 1 2 1 and step 2 a pixel gets either both ends, 1 + 1, or the middle, 2. With 1 1 1 it gets 2 or 1, so stripes appear.

## Understand The Problem

- Only the inside counts; at the border some stamps are missing.
- `even` speaks about an endless floor and every step up to the stamp's size.
- `spots` can pass 32 bits.

> **Note:** The usual advice, a stamp size divisible by the step, only makes an even start possible for equal weights. Training can still make it uneven.

## Coming Up With The Solution

### Example 1: one row, stamp 1 2 2 1

Step 2 joins places 0 and 2, 1 + 2 = 3, and places 1 and 3, 2 + 1 = 3: even. Step 3 joins places 0 and 3, 1 + 1 = 2; the others give 2 and 2: even. Step 4 gives 1, 2, 2, 1: uneven.

**Why this example?** Size 4 is not divisible by 3, yet step 3 is even.

### Brute force

Print the floor. With a million stamps each way that is hopeless.

### Optimal

The stamp places that touch a pixel have row numbers with the same remainder modulo `sh`, and columns likewise modulo `sw`. So fold the stamp into a table of `sh` by `sw` sums. Count how often each remainder comes up between the first and the last inside row and column; the product counts pixels. Repeat the folding for all step pairs; fold the rows once per `a` and reuse them.

## Writing The Solution

Read the input, call `ink_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kh^2 · kw^2) and the extra space is O(kh · kw + sh · sw).

Common mistake: Checking rows and columns apart. A diagonal pattern has equal row sums and column sums and is still uneven.

**An overlap pattern repeats with the step, so the stamp folded by the step tells everything.**
