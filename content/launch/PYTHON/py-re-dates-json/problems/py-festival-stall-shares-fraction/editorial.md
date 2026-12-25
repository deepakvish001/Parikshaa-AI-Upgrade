## Problem

**How do you add shares exactly and find the smallest collection that splits into whole rupees?**

```text
Input     Output
1         5/8 3/8 8 1
1/4 3/8
```

One quarter and three eighths make five eighths, three eighths are left, and 8 rupees split into 2 and 3.

## Understand The Problem

- Reduce each share before looking at its denominator.
- The fourth value is the gcd of the rupee amounts.

> **Note:** `print` of a whole Fraction shows `1`, not `1/1`, so print numerator and denominator.

## Coming Up With The Solution

### Example 1: two unreduced shares

Take 2/6 and 4/8. They reduce to 1/3 and 1/2. The sum is 5/6 and 1/6 is left. The LCM of 3 and 2 is 6, so the stalls get 2 and 3 rupees, and the biggest note is 1.

**Why this example?** with the written denominators 6 and 8 you would wrongly ask for 24 rupees.

### Brute force

Add with your own gcd, then try the multiples of the current amount until the next denominator divides it. It is right but walks many steps for big primes.

### Optimal

Make a `Fraction` of each string; it reduces itself and adds exactly. Fold the denominators into an LCM with `smallest * d // gcd(smallest, d)`. Multiply each share by it to get the rupees and fold those with `gcd`, starting from 0, which also handles all zeros.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n * log) and the extra space is O(n).

Common mistake: multiplying all denominators together, which gives a common multiple but not the smallest one.

**LCM joins denominators, gcd finds the biggest common piece.**
