## Problem

**For each question find the second of the k-th visit to bag p.**

```text
Input     Output
3         5
4 2 1 1   10
4 2 2 4   3
4 2 3 2
```

With 4 bags a round has 6 seconds. From start 2, bag 2 is visited at offsets 0 and 4, so the 4th visit is one round later at 6 + 4 = 10.

## Understand The Problem

- The start itself counts as a sniff.
- The end bags get one sniff in a round, the others two.
- Answers reach about 2 · 10^18, so use 64 bits.

> **Note:** The dog repeats itself after every full round.

## Coming Up With The Solution

### Example 1: a bag behind the dog

Take 6 bags, start 4, bag 2. A round has 10 seconds. The dog goes up first and meets bag 2 on the way down, at second 6, then on the way up at second 8. The next round gives 16 and 18.

**Why this example?** Here the downward visit comes first, which many solutions get wrong.

### Brute force

Walking second by second can need 2 · 10^18 steps for one question.

### Optimal

Number the seconds of a round 0 to 2(n − 1) − 1: up first, then down. The start is number s − 1. Bag p sits at p − 1 and at 2(n − 1) − (p − 1), taken modulo the round. Subtract s − 1 modulo the round to get the waiting times, drop a repeat and sort them. With one or two offsets, skip (k − 1) divided by that count whole rounds and take the remaining offset. One bag is separate.

## Writing The Solution

Read the input, call `sniffTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sniffer-dog-kth-visit-to-bag-run]]

The time complexity is O(1) per question and the extra space is O(1).

Common mistake: counting an end bag twice.

**For a walk that repeats, find the period and the offsets inside it.**
