## Problem

**Work out the focal loss from raw logits, and how much of it, and of the plain loss, comes from easy negatives.**

```text
Input            Output
1                1.429192 0.012837 0.111344
3 2 0.25 2 0.3
0 -2
-1 3
2 0
1 0
0 -1
0 0
```

The two easy negatives cost 0.127 and 0.313 in the plain loss. The focal factor multiplies them by about 0.014 and 0.072, so their share almost disappears.

## Understand The Problem

- An ignored entry is in no sum and in no count.
- The loss is divided by the number of cars, at least 1.
- An entry is easy only when p is strictly below the line.

> **Note:** Dividing by all entries would make the loss depend on how many patches of road the photo has.

## Coming Up With The Solution

### Example 1: one car against a thousand patches

A thousand road patches with p = 0.01 cost about 0.01 each, together 10. One missed car with p = 0.1 costs 2.3. With gamma 2 a patch costs 0.0001 times 0.01, together 0.001, and the car 0.81 times 2.3, about 1.9.

**Why this example?** The same photo goes from "mostly road" to "mostly the car".

### Brute force

Go over the entries one at a time and pick a safe formula by the sign of the logit. It is right, only slow for many photos.

### Optimal

Flip the logit's sign where the target is 0 and call it m. Then every entry looks like a positive: p_t is the sigmoid of m. The plain loss is the log of 1 + exp(-m), which `logaddexp(0, -m)` gives without overflow. The factor 1 - p_t is the sigmoid of -m; get it as exp of minus the plain loss for the opposite sign. Mask the ignored entries, then sum.

## Writing The Solution

Read the input, call `focal_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(A C) and the extra space is O(A C).

Common mistake: Working out p and taking its log. At logit -1000 the probability rounds to 0, and the loss becomes infinite.

**Stay with logits until the last step, and let the easy ones be quiet.**
