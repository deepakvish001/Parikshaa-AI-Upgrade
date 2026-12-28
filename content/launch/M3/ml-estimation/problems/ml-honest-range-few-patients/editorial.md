## Problem

**Give the plain and the honest range of the true share for many clinics.**

```text
Input     Output
1         0.000000000 0.000000000 0.000000000 0.500000000
4 2.00    1.000000000 1.000000000 0.428571429 1.000000000
0 3 2 0   0.000000000 1.000000000 0.146446609 0.853553391
4 3 4 0   0.000000000 1.000000000 0.000000000 1.000000000
```

With 3 well of 3 the plain error is 0, but a true share of 3/7 could still give such a week by the rule with `z` = 2, so the honest range starts there.

## Understand The Problem

- `z` says how many standard errors of gap are still accepted.
- Each share $p$ brings its own error, largest at one half and 0 at both ends.
- A clinic with no patient is a rule of its own.

> **Note:** The honest range is known as the Wilson interval. For large `n` both ranges nearly agree.

## Coming Up With The Solution

### Example 1: one small clinic

Take 1 well of 2 with `z` = 2. Squaring gives (0.5 - p)² = 2p(1 - p), so 3p² - 3p + 0.25 = 0. The roots are 0.0918 and 0.9082. The plain range is 0.5 ± 0.707, cut to 0 and 1.

**Why this example?** It shows the squared condition turning into numbers anyone can solve.

### Brute force

Halve the step from the seen share outward until the condition breaks. It is right, but costs about 160 checks for each clinic, one clinic at a time.

### Optimal

Both sides of the condition are positive, so square them. With $w = z^2 / n$ this is `(1 + w) p² - (2p̂ + w) p + p̂² = 0`. The middle of the roots is `(p̂ + w / 2) / (1 + w)`; the reach is `z · sqrt(p̂(1 - p̂) / n + z² / (4n²))` over the same `1 + w`. Arrays give all clinics at once; put a harmless 1 where `n` is 0 and overwrite those rows at the end.

## Writing The Solution

Read the input, call `two_ranges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) and the extra space is O(r).

Common mistake: Keeping the range centred on the seen share. The middle moves towards one half, and most with few patients.

**Ask every possible share about its own error, not the seen one.**
