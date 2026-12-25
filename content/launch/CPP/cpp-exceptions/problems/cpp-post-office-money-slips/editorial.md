## Problem

**How do you turn a typed line into a number and know exactly what was wrong with it?**

```text
Input   Output
4       ok 250
250     ok -40
-40     extra 2
75rs    no number
abc     total 210
```

`stoi` reads 250 and -40 completely. In `75rs` it stops after two characters, so two are left. In `abc` it finds no digit at the start and throws.

## Understand The Problem

- Spaces before the number are skipped by `stoi`, spaces after it are left over.
- A rejected slip adds nothing to the total.

> **Note:** `stoi` does not fail on junk at the end; you must ask where it stopped.

## Coming Up With The Solution

### Example 1: junk after the digits

Take the line `-8kg`. `stoi` reads the minus and the 8, meets `k` and stops. It returns -8 and sets `used` to 2. The length is 4, so two characters are left, and the answer is `extra 2`. The total does not change.

**Why this example?** without the position the slip would be accepted as -8.

### Brute force

Parse by hand: skip spaces, read a sign, then add digit after digit while checking the int limits. It works, but the overflow tests are easy to get wrong, above all for the smallest int.

### Optimal

Call `stoi(slip, &used)` inside `try`. It throws `invalid_argument` when there is no digit to read and `out_of_range` when the digits form a number outside `int`, so two handlers give two messages. When it returns, compare `used` with `slip.size()`. The total is a `long long` because many large slips pass the int limit.

## Writing The Solution

Read the input, call `readSlip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: trusting a returned value without reading `used`, so `75rs` counts as 75.

**With `stoi`, always check where it stopped.**
