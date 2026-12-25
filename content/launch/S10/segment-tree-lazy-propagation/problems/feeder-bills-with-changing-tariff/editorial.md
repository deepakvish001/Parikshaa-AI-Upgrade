## Problem

**Collect the unpaid bills of a range while power and tariff keep changing.**

```text
Input     Output
3 8       32
2 5 1     47
3 2       0
2 3
1 2 2 4
3 1
4 1 2
3 2
4 1 3
4 2 2
```

Tariff 1 for 2 hours, then tariff 3 for 1 hour gives a running total of 5. The first visit takes feeders 1 and 2, then two more hours at tariff 3 raise the total to 11.

## Understand The Problem

- The tariff and the hours are global. Power and payment are per range.
- A bill grows only when hours pass, at the values of that moment.
- A collected bill restarts from zero.

> **Note:** Passing hours touch every feeder, so they must be stored in one global number.

## Coming Up With The Solution

### Example 1: one feeder across two tariffs

A feeder draws 3 kW. 2 hours at tariff 1 make `paid = 2`. Tariff 5 for 1 hour makes `paid = 7`. With base 0 the bill is `3 · 7 = 21`. Now set its power to 1: base becomes `0 + (3 - 1) · 7 = 14`, and the bill is still `14 + 1 · 7 = 21`.

**Why this example?** It shows that the base absorbs the past when the rate changes.

### Brute force

Add each hour to every feeder. With 30000 feeders and 30000 events this is about 900 million steps.

### Optimal

Let `paid` be the sum of tariff · hours so far. Write a bill as `base + power · paid`. A new power `v` adds `(power - v) · paid` to the base. Collecting sets base to `-power · paid`. Both are changes of the pair (base, power) by a small linear rule, and two such rules join into one. So a segment tree with sums of base and power and one lazy rule does it, and events 2 and 3 cost O(1).

## Writing The Solution

Read the input, call `dueBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:feeder-bills-with-changing-tar-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: storing only "set to v" as the tag and reading `paid` when the tag is pushed down. The clock has moved on by then.

**Let a global clock absorb what happens to everyone, and put the clock's value inside the tag.**
