## Problem

**For each mark, count the sequences of `n` presses that end there.**

```text
Input     Output
3 0 5 2   11 11 10
0 1
1 0
```

With 2 buttons there are 32 sequences, and they split as 11, 11 and 10.

## Understand The Problem

- A turn adds `d`; a mirror subtracts the position from `d`.
- `n` can be 10^18, so presses cannot be simulated.
- A matrix of size `m` cubed costs too much at `m = 500`.

> **Note:** Turn then mirror is still a mirror. All effects are `x + j` or `j - x`.

## Coming Up With The Solution

### Example 1: a clock with 4 marks

Press turn 1, then mirror 0, starting at 0: the hand goes to 1 and then to 3. The same as one mirror with 3.

**Why this example?** It shows that two presses act like a single button.

### Brute force

Keep a count per mark and press once at a time. This is `O(n·m·b)`.

### Optimal

Let `turn[j]` count the sequences that act as `x + j` and `mirror[j]` those that act as `j - x`. Join block A then block B: turn then turn adds the numbers; mirror then turn also gives a mirror with the sum; turn `i` then mirror `j` gives mirror `j - i`; two mirrors give turn `j - i`. Each rule is a cyclic convolution, after reversing an array where there is a minus. Double the block for each bit of `n`, and apply it to the hand's counts when the bit is 1. The total is `O(m² log n)`.

## Writing The Solution

Read the input, call `handCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clock-hand-turn-and-mirror-but-run]]

The time complexity is O(b + m² · log n) and the extra space is O(m).

Common mistake: adding the numbers for every pair, as if mirrors did not reverse.

**Before building a big matrix, ask how few different effects there really are.**
