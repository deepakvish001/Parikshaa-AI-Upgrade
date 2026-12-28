## Problem

**Learn Ramdin's hidden rule from judged crates and say his word for the fresh ones, right at least 88 percent of the time.**

```text
Input              Output
1                  1 0 1 1 1 1 1 0
8 1 24 2 8
0.56956 3145.2 0
0.5756 3452.2 0
1.5533 2014.2 0
1.0432 964.77 0
0.30062 4279.6 0
0.87312 2400.1 1
0.45434 8505 0
1.4473 3980.4 1
1.7145 1895.6 0
1.3016 1197.6 0
2.2855 4311.1 1
1.4653 1671.1 0
0.51288 4548.6 0
0.74435 3986.9 0
0.6222 2837.1 1
0.66769 1583.3 1
0.82479 6431.8 0
0.57247 992.16 1
1.7933 1949.9 0
1.4618 2269.2 1
1.5016 3681.6 1
0.8484 1487.4 1
2.5754 10903 1
4.2838 4547.8 0
2.0637 8246.7
1.4374 1361.6
1.5671 7027.9
1.1942 3747.9
2.1979 4146.6
0.72645 3005.5
0.72791 3354.2
1.5582 16142
```

The rule found on the 24 judged crates gives the right word for all 8 fresh ones.

## Understand The Problem

- The columns have no names and very different units.
- Each case is a new notebook, so nothing carries over from one to the next.
- The score is one accuracy over the whole file.

> **Note:** About 4 in 100 words are slips. Chasing every training word makes the rule worse, not better.

## Coming Up With The Solution

### Example 1: weight and price

Take crates (weight, price) = (10, 20), (100, 200), (10, 80), (100, 50). The first two are "shop". Neither weight nor price separates them. The ratio price/weight is 2, 2, 8, 0.5: "shop" is the stretch around 2, and both 0.5 and 8 are "juice".

**Why this example?** It shows a rule with a middle. One cut on the ratio cannot do it, a stretch can.

### Brute force

Make the ratio and the product of every pair and try all runs of 16 equal groups. It clears the bar, but its edges are rough.

### Optimal

Work in logs, where a ratio is a difference and a product is a sum. Sort each made column. Give a row +1 when its word is 1 and -1 when it is 0: the best inside is the run with the largest sum, found by a running sum minus its smallest value so far. Do the same for "inside means 0". Keep the made column with the most right words.

## Writing The Solution

Read the input, call `sort_crates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^2 · n log n) and the extra space is O(d^2 · n).

Common mistake: Giving all raw columns to a nearest-neighbour or straight-line rule and then tuning it. The signal sits in one pair, and the other columns only add noise.

**Before a bigger model, ask which two numbers a person would combine.**
