## Problem

**Count the blocks of the log that are proper after at most one letter is changed.**

```text
Input   Output
OIIO    2
```

In `OIIO` only `OI` and `II` can be made proper, so the answer is 2.

## Understand The Problem

- `O` counts as +1 and `I` as -1; the running total tells how many boats are out compared with the block's start.
- A proper block ends at 0 and never drops below 0.
- One change moves every running total after it by 2, in one direction.

> **Note:** A block with total 0 that dips below 0 cannot be saved, because any change spoils the total.

## Coming Up With The Solution

### Example 1: one careless letter

The block `IOIO` has total 0 but starts with a return, so no change helps. The block `II` has total -2 and lowest point -2. Changing the first `I` gives `OI`, which is proper.

**Why this example?** It shows both sides: the total decides which change is needed, and the lowest point decides whether that change is enough.

### Brute force

Try every block and every single change. That is cubic in the length, and even a quadratic version with running totals needs about 20 billion steps for 200000 letters.

### Optimal

With total 0 no change is possible, so the lowest point must be at least 0. With total +2 an `O` becomes `I`; this only lowers values, so the lowest point must be at least 0, and changing the last `O` then works. With total -2 an `I` becomes `O`; changing the first `I` that goes below 0 works if the lowest point is at least -2. Now sweep the log. For each running value keep the number of earlier positions that have not yet dropped too far. Because the value moves by 1, only one bucket dies at each step.

## Writing The Solution

Read the input, call `cleanStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gate-log-with-one-slip-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: allowing total -2 blocks to dip to any depth, or demanding that they never dip below 0 (then none would count).

**Split by the final total, then ask how low each case may go.**
