## Problem

**How do you try every plate with one dish from each counter and report the best one?**

```text
Input        Output
2 50         5
2 30 20      50
3 20 30 20   1 1
```

The six totals in order are 50, 60, 50, 40, 50, 40. Five are within 50, the best is 50, and its first plate is `1 1`.

## Understand The Problem

- Every counter gives exactly one dish, and the number of counters varies.
- Equal prices at different numbers are still different plates.

> **Note:** the tie rule is the same order in which `product` yields its tuples.

## Coming Up With The Solution

### Example 1: a tie between two plates

Take counters `[4, 6]` and `[6, 4]` with money 10. The plates come as `1 1` (10), `1 2` (8), `2 1` (12), `2 2` (10). Three are affordable and the best total is 10. `1 1` reached it first, so `2 2` must not replace it.

**Why this example?** two plates share the best total, which tests the tie rule.

### Brute force

Start with one empty plate and, for each counter, extend every partial plate with every dish. This holds all plates in memory, up to 59049 of them, before looking at any.

### Optimal

`product` with `*` takes any number of lists and produces the plates one at a time. Give it ranges of dish numbers, so that each tuple is already the answer format. It changes the last counter fastest, so plates come with the smallest first numbers first. Count each affordable plate and replace the best only when the total is strictly larger. That keeps the first of equal plates.

## Writing The Solution

Read the input, call `best_plate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(9^k * k) and the extra space is O(k).

Common mistake: writing `>=` when updating the best, which keeps the last tied plate instead of the first.

**For one choice from each list, use `product(*lists)`.**
