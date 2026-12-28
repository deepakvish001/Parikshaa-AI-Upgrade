## Problem

**Follow a run with a slow average whose decay warms up, and also give the average without the share of its zero start.**

```text
Input          Output
1              8.25000000 1.50000000
2 2 1 0.9000   8.64285714 1.57142857
11.00 22.00
8.00 -4.00
```

Two steps keep 2/11 and 1/4. The first weight ends at 8.25, and the rows hold 21/22 of the shadow, so the corrected value is 8.642857.

## Understand The Problem

- Steps count from 1.
- The decay grows with the step until the limit `decay` is reached.
- One set of shares serves all `k` weights.

> **Note:** Without the warm-up a decay of 0.999 would leave the shadow close to 0 for hundreds of steps.

## Coming Up With The Solution

### Example 1: three steps by hand

Say the shares kept are 0.5, 0.5, 0.8 and the rows are 4, 8, 10. The rows enter with 0.5, 0.5, 0.2. Later steps cut them to 0.2, 0.4, 0.2. The shadow is 0.8 + 3.2 + 2 = 6. The shares add up to 0.8, so the corrected value is 7.5.

**Why this example?** It shows that a row fades only through the steps after it.

### Brute force

Update the shadow step by step. The formula is right, but 3 million small NumPy updates take many seconds.

### Optimal

Unroll the rule. Row t has the share 1 minus its d, times the product of all later d values. Take a cumulative product of d from the end, moved by one place, with 1 for the last step. Shares times rows is the shadow. The sum of the shares is 1 minus the product of all d values.

## Writing The Solution

Read the input, call `shadow_of_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · k) and the extra space is O(T).

Common mistake: Dividing by 1 minus `decay` to the power T. That is right only when d never changes.

**Find the share of every step first, and the average is a single product.**
