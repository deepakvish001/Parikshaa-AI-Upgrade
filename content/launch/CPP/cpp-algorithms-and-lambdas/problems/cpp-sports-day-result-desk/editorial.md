## Problem

**How do you order the results with ties intact, share ranks, total the houses and answer many time ranges fast?**

```text
Input          Output
4 2 2 3        1 meena
ravi 12 1 0    2 ravi
meena 11 2 0   2 sara
john 9 2 1     DQ john
sara 12 2 0    houses 2 5
11 12          3
1 10           0
```

John's slip says disqualified, so he goes to the end. Meena is fastest. Ravi's slip came before Sara's, so he stays first among the two with time 12, and both are rank 2.

## Understand The Problem

- A disqualified runner has no rank, earns nothing and is not counted in a range.
- Equal times never change their slip order, whatever the names are.
- Both ends of a question are included.

> **Note:** ranks skip numbers after a tie.

## Coming Up With The Solution

### Example 1: a tie for first

Take times 8, 8 and 10 with `top = 3`. The ranks are 1, 1 and 3, not 1, 1 and 2. The points are 3, 3 and 1. The range 8 to 9 holds two finishers.

**Why this example?** it shows the skipped rank and the included lower end.

### Brute force

Run `count_if` over the finishers for every question. It is correct, but 40000 questions over 40000 runners are 1.6 billion checks.

### Optimal

`stable_partition` moves finishers to the front and keeps both groups in slip order. `stable_sort` on the finishers only, comparing times, keeps tied runners in order. In a sorted list a rank is one more than the index of the first runner with that time, so copy the previous rank on a tie. Add each finisher's points to the house. Times now rise, so `lower_bound` finds the first time not below `low` and `upper_bound` the first above `high`; their distance is the answer. Both take a lambda that compares a `Runner` with a number, with the arguments in opposite order.

## Writing The Solution

Read the input, call `standings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + q log n) and the extra space is O(n).

Common mistake: writing the `upper_bound` lambda with the same argument order as the `lower_bound` one.

**Sort once, keep ties stable, and let binary search answer the ranges.**
