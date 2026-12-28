## Problem

**Repair the function that turns camera photos into the planes the model was trained on.**

```text
Input                 Output
1                     1 3 1 2
1 1 2                 0.60000000 1.00000000
0.5 0.4 0.2           0.00000000 -1.00000000
0.5 0.2 0.1           0.00000000 -2.00000000
51 102 204 0 51 255
```

The red value 204 is 0.8 of the full 255, and with red's own mean 0.5 and spread 0.5 it becomes 0.6.

## Understand The Problem

- The camera gives blue, green, red; the two lists hold red, green, blue.
- The result has the colour axis second, red plane first.
- Green sits in the middle of both orders, so it can never show the fault.

> **Note:** The shape says nothing about the order inside an axis. Both orders have size 3, so no error can appear.

## Coming Up With The Solution

### Example 1: one brick coloured pixel

Take blue 0, green 51, red 255 with means 0.6, 0.2, 0.1 and all spreads 0.1. Red gives (1 - 0.6) / 0.1 = 4. The found program takes blue's mean and gets 9. Green gives 0 in both.

**Why this example?** One pixel is enough, because every pixel makes the same mistake.

### Brute force

Loop over the photos, the three colours and the pixels and scale each value alone. It is right, only slow in Python.

### Optimal

The found code scales first and turns the colours round afterwards. The planes then stand in the right order but carry each other's mean and spread. Turn the last axis round before scaling. Now both sides read red, green, blue, and the stretching over the last axis pairs them correctly. Then move that axis to second place with a transpose. Turning `mean` and `std` round and keeping the late turn of the planes works as well.

## Writing The Solution

Read the input, call `prepare_photos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b · h · w) and the extra space is O(b · h · w).

Common mistake: Turning only the mean, or leaving out the turn of the planes: each repairs one half.

**Name the order of every axis of size 3, on both sides of each minus and each division.**
