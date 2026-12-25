## Problem

**How can one method add up lists whose entries are different kinds of numbers?**

```text
Input          Output
3 20           30
I 3 15 30 -5   32
D 2 1 2        20
L 1 100        2
```

With `cap` `20`, the entry `30` counts as `20`, so the first total is `30`. The dozens are `12` and `24`, so the second is `32`, which is the largest.

## Understand The Problem

- A `List<Integer>` is not a `List<Number>`, so the parameter needs a wildcard.
- Each item read from the list can be used as a `Number`.
- The limit works on each entry, and negative entries stay as they are.

> **Note:** the totals can be far larger than an `int` can hold.

## Coming Up With The Solution

### Example 1: two small registers

Take `cap` `4`. Register one is `9 2`, which counts as `4 + 2 = 6`. Register two is one dozen and minus one dozen, so the entries are `12` and `-12`, counted as `4 - 12 = -8`. The first register wins.

**Why this example?** the limit changes the first total and only one of the two dozen entries.

### Brute force

Compute a register's total again for every comparison with another register. It is correct but repeats the same additions up to a thousand times.

### Optimal

Declare the parameter as `List<? extends Number>`. You may read `Number` items from it, but you cannot add to it, because the real type is unknown. Call `longValue()` on each entry, take the smaller of it and `cap`, and add into a `long`. For `biggest`, take the first total as the best, and replace it only on a strictly larger one, so ties keep the earlier register.

## Writing The Solution

Read the input, call `total`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S) and the extra space is O(1).

Common mistake: using `intValue()`, which silently cuts a large `long` and gives a strange total.

**A list you only read from takes `? extends`.**
