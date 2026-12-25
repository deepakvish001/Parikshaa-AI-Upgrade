## Problem

**Count the ways to cover the side exactly within the three stocks.**

```text
Input               Output
1                   5
12 2 3 5 10 10 10
```

For each number of long panels the two shorter kinds must cover the rest: 12, then 7, then 2 cm.

## Understand The Problem

- `x`, `y`, `z` are how many panels of each kind are used.
- `X`, `Y`, `Z` are the stocks.
- The order of panels along the side does not matter.

> **Note:** `Z` summed over all cases is only 10^5, but `X` can be 10^9.

## Coming Up With The Solution

### Example 1: one fixed z

Suppose 29 cm remain, panels are 3 and 5 cm, and there are at most 4 panels of 5 cm and 8 of 3 cm. The 5 cm stock covers at most 20, so 3x must be at least 9: x is at least 3. Also x is at most 8. From `3x ≡ 29 (mod 5)` we get x = 3 mod 5, so x = 3 or 8. Two ways.

**Why this example?** Both stocks become limits on a single number.

### Brute force

Try every z and every x. That is up to 10^14 steps.

### Optimal

Loop over `z`. The rest `r = n - c·z` must be divisible by `g = gcd(a, b)`; divide all three by `g` to get `r'`, `a'`, `b'`. Now `y = (r' - a'·x) / b'`. The condition `y ≤ Y` means `x ≥ ceil((r' - b'·Y) / a')`, and `y ≥ 0` means `x ≤ r' / a'`. Cut this range with `0..X`. The valid `x` are one remainder modulo `b'`, found with the inverse of `a'`, which is the same for every `z`. Count them by one division.

## Writing The Solution

Read the input, call `fenceWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-panel-fence-with-stock-run]]

The time complexity is O(Z + log) per case and the extra space is O(1).

Common mistake: forgetting that the stock of `b` panels also limits `x`, from below.

**Loop over the small variable and count the other two with arithmetic.**
