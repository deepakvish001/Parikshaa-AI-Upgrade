## Problem

**Count the settings in which the second player wins, and print the smallest one.**

```text
Input   Output
4       2
5 6     AAAB
3 1
2 4
7 4
```

Only AAAB and BAAA give XOR 0, so the count is 2.

## Understand The Problem

- Kabir moves first, so Meera needs a losing position for him.
- A before B at the earliest bell that differs.
- The count is taken modulo a prime.

> **Note:** A Nim position is lost for the mover exactly when the XOR is 0.

## Coming Up With The Solution

### Example 1: three bells

Take bells (1, 2), (1, 2), (3, 0). All A gives XOR 3. Each switch of bell 1 or 2 changes it by 3, and bell 3 changes it by 3 too. So an odd number of switches is needed. The smallest setting is AAB.

**Why this example?** All changes are equal, so the choice can wait until the last bell.

### Brute force

Try all 2^n settings and check the XOR. That stops working near 25 bells.

### Optimal

Meera wins when the XOR is 0. Let need be the XOR of all A values. A switch of bell i adds d = a XOR b, so we want a subset of the d values with XOR equal to need. Put the d values into a XOR basis from the last bell to the first, and remember the bell of each basis element. The elements from bells after i then span exactly the changes of those bells. Go from bell 1: if need lies in the span of later bells, keep A. Otherwise choose B and XOR d into need. The number of subsets with a given XOR is 2^(n - rank) when at least one exists.

## Writing The Solution

Read the input, call `setBells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-bells-two-settings-trap-run]]

The time complexity is O(60 · n) and the extra space is O(n).

Common mistake: switching greedily whenever the XOR gets smaller.

**To decide letters in order, you only need to know what the rest can still make.**
