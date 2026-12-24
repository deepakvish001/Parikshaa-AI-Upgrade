## Problem

**Choose wood or coal for every day at the smallest total cost, with at most two coal days in a row.**

```text
Input       Output
5 2         25
9 9 9 9 9
3 3 3 3 3
```

Coal is much cheaper, but a third coal day is banned, so day 3 uses wood and two change charges are paid: 25.

## Understand The Problem

- Every day needs exactly one fuel.
- `S` is paid whenever two neighbouring days differ.
- Three coal days in a row are never allowed.

> **Note:** Picking the cheaper fuel each day ignores the change charge and the limit.

## Coming Up With The Solution

### Example 1: a charge worth paying once

Take S = 5, wood costs 6, 6 and coal costs 8, 1. Wood then coal costs 6 + 1 + 5 = 12. Wood twice also costs 12. Coal twice costs 9, which is best.

**Why this example?** A dear first coal day can save the change charge.

### Brute force

Try all 2^n strings of fuels and check each. That works for 20 days, not for 100000.

### Optimal

The future depends on the fuel of today and, for coal, on how many coal days in a row we have had. So keep three costs: `wood`, `one` (first coal day) and `two` (second). New wood comes from wood for free, or from either coal state plus S. A first coal day comes only from wood plus S. A second coal day comes only from `one`. Take the smallest of the three at the end.

## Writing The Solution

Read the input, call `cheapestFire`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kiln-fuel-wood-or-coal-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: letting `two` go to another coal day.

**A limit on a run becomes extra states.**
