## Problem

**Fill the tank with as many whole litres as possible while its average fat stays at least `t`.**

```text
Input   Output
4 10    17
10 7
5 14
6 8
4 10
```

With `t = 10`, the can with fat 14 builds a spare of 20. The fat 10 can costs nothing, the fat 8 can costs 12, and the last 8 buys 2 litres of fat 7.

## Understand The Problem

- The average is weighted: each can counts in proportion to the litres taken from it.
- Whole litres only, so the last can may be used partly.
- With 100000 cans of a million litres the answer passes 32 bits.

> **Note:** Do not compute the average itself. Keep the sum of `fat - t` over all litres in the tank; the tank passes while it is not negative.

## Coming Up With The Solution

### Example 1: one rich can and two weak ones

Take `t = 50` and cans (4 litres, 80), (10, 40) and (10, 20). The first gives spare 120. The fat 40 can costs 10 a litre, 100 in all, leaving 20. The fat 20 can costs 30 a litre, so none fits. Total 14.

**Why this example?** It shows the order: the can that costs less per litre goes first, even if another is smaller.

### Brute force

List every litre, richest first, and keep the longest prefix that passes. With 10^11 litres this cannot even be stored.

### Optimal

A tank passes when the sum of `fat - t` over its litres is at least 0. Litres with `fat >= t` help, so take all of them. For the rest, a litre with higher fat costs less spare, so swapping a leaner litre in the tank for a richer one outside never hurts. So go through cans from richest to leanest, take whole cans while the spare stays non-negative, then `spare // (t - fat)` litres of the next one and stop. Sorting gives `O(n log n)`; there are only 101 fat values, so buckets also work.

## Writing The Solution

Read the input, call `mostMilk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-dairy-most-milk-at-fat-l-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: ordering the weak cans by size or by total cost instead of cost per litre.

**For a weighted average limit, track the surplus and spend it where each unit is cheapest.**
