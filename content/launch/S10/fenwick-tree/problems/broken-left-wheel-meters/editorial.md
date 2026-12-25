## Problem

**Handle signals that erase the leftmost wheel of many meters, set single meters, and give range sums.**

```text
Input         Output
3 5           309 347
5307 8 1002
1 1 3
3 1 3
1 2 3
2 2 40
3 1 3
```

After the first signal the meters are 307, 0 and 2, so the sum is 309. Later house 2 is set to 40 and the sum is 347.

## Understand The Problem

- A signal removes one leading non-zero digit of each meter in `l..r`.
- A meter showing `0` does not change.
- A set message gives a meter a new reading, which can be hit again.

> **Note:** The change depends on the digits of each meter, so one common amount cannot be added to a range.

## Coming Up With The Solution

### Example 1: one meter and its life

The meter shows 4070. One signal leaves 70, the next leaves 0, and after that it never changes. It needed only two real changes.

**Why this example?** It shows that real changes are few, even when signals are many.

### Brute force

Do every signal on every house of the range. With 50000 signals on 50000 houses that is about 2.5 billion steps.

### Optimal

A reading has at most 10 wheels, so without a set message it changes at most 10 times. A set message gives back at most 10 new changes. So all real changes are at most `10 · (n + q)`. Keep the positions of non-zero meters in a structure that jumps to the next one from `l`. For each, compute the new reading and add the difference to a Fenwick tree. Sum questions are two prefix sums.

## Writing The Solution

Read the input, call `wheelTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:broken-left-wheel-meters-run]]

The time complexity is O((n + q) · 10 · log n) and the extra space is O(n).

Common mistake: forgetting that a set message can make a finished meter non-zero again.

**If each element can change only a few times, visit just the ones that still can.**
