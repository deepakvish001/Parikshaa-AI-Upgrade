## Problem

**What are the exact total, the exact largest entry and the number of entries outside the safe range?**

```text
Input                   Output
3                       9007199254740988 9007199254740991 0
9007199254740991 2 -5
```

The entries of sample 1 are the limit itself, 2 and -5. The total is the limit minus 3, the limit is the largest, and no entry is outside the range.

## Understand The Problem

- The entries arrive as strings, so nothing is rounded before your code runs.
- The limit itself counts as safe.

> **Note:** a `BigInt` cannot be mixed with a number in `+`.

## Coming Up With The Solution

### Example 1: two neighbours that look the same

Take the entries 9007199254740995 and -1. The first is above the limit, so the unsafe count is 1. The total is 9007199254740994 and the largest is 9007199254740995. With plain numbers the first entry would already be stored as a different value.

**Why this example?** the rounding happens at the moment of conversion, before any sum.

### Brute force

Do the addition on the digit strings, as on paper, with the signs handled by hand. It is exact but long.

### Optimal

Call `BigInt(text)` on each entry. Keep a total that starts at `0n`, a best value that starts as the first entry, and a counter. Compare each value with `BigInt(Number.MAX_SAFE_INTEGER)` and its negative. `Math.max` does not accept `BigInt`, so compare with `>`.

## Writing The Solution

Read the input, call `auditLedger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) and the extra space is O(d).

Common mistake: writing `BigInt(Number(text))`, which rounds first and then keeps the wrong value exactly.

**Big whole numbers go from text to BigInt in one step.**
