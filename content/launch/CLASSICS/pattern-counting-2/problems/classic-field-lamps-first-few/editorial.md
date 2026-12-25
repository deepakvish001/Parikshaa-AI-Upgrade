## Problem

**Count the steps after which the lamps that are on are exactly the first few lamps.**

```text
Input       Output
5           3
1 3 2 5 4
```

The largest lamp number after steps 1 to 5 is 1, 3, 3, 5, 5. It equals the step number at steps 1, 3 and 5.

## Understand The Problem

- After step `k` exactly `k` different lamps are on.
- A neat moment means those are lamps `1` to `k`.
- The last step is always neat.

> **Note:** You do not need to remember which lamps are on. One number is enough.

## Coming Up With The Solution

### Example 1: a far lamp that holds things up

Take the order 2, 1, 3, 5, 4. After step 1 the largest is 2, not 1. After step 2 it is 2: neat. After step 3 it is 3: neat. After step 4 it is 5, not 4. After step 5 it is 5: neat. The count is 3.

**Why this example?** The far lamp 5 blocks step 4 until lamp 4 fills the gap, and the very first step is not neat.

### Brute force

After each step, look at lamps 1, 2, and so on up to k, and see that all are on. When lamps go on in order, this is about 5 billion checks for 100000 lamps.

### Optimal

There are `k` different numbers on. If the largest of them is `k`, they all lie between 1 and k, and only k numbers exist there, so they are exactly 1 to k. If the largest is above k, that lamp is not among the first few. So keep a running maximum and count the steps where it equals the step number.

## Writing The Solution

Read the input, call `countMoments`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-field-lamps-first-few-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: counting a moment when the lamps form any unbroken block. Lamps 3, 4, 5 are a block but do not start at lamp 1.

**In a permutation, the first k values are 1 to k exactly when their maximum is k.**
