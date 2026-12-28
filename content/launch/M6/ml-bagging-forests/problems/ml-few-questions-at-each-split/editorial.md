## Problem

**Turn over features in a given order until `m` useful ones were seen, and return the best cut among those only.**

```text
Input         Output
2             2 7.500000 100.000000 2
4 3 1         -1 0.000000 0.000000 2
5 1 7
5 2 7
5 3 8
5 4 9
10 20 30 40
0 2 1
3 2 2
4 4
4 4
4 4
1 2 3
1 0
```

Feature 0 is the same everywhere, so it is passed over; feature 2 is the only look, and cutting it at 7.5 leaves means of 15 and 35 with a fall of 100.

## Understand The Problem

- Turned over counts all the entries, looked at only those that vary.
- A cut lies between two different values, never inside a group of equal ones.
- Ties are settled by the feature's number, not by its place in the order.

> **Note:** A node may miss the very best feature. That is wanted: one tree gets a little worse, but the trees stop making the same mistakes together.

## Coming Up With The Solution

### Example 1: three scooters and two looks

Costs 10, 20, 60. The order is wheels (constant), age 1, 2, 3, then km 5, 9, 7. Age cut at 2.5 parts 10, 20 from 60: means 15 and 60, fall 2/9 · 45 · 45 = 450. Km cut at 6 parts 10 from 20, 60: means 10 and 40, fall 200. Age wins, three entries turned over.

**Why this example?** The first card is constant, so it shows that two looks can need three cards.

### Brute force

For every midpoint, split the costs and work out both variances again. One column of 5,000 different values already needs 25 million steps.

### Optimal

First find the columns whose smallest and largest value differ, and keep the first `m` of them in the order. Sort each and carry the costs along; the running sum is the left total of every cut. The fall is the product of the two shares times the squared gap of the two means, so no variance is needed. Strike out the places between equal values and take the first of the largest.

## Writing The Solution

Read the input, call `best_of_few`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n p + m n log n) and the extra space is O(n m).

Common mistake: Taking the first `m` entries and then dropping the constant ones. The node then looks at too few features, or at none.

**Choose the columns first, then let one sort and one running sum try every cut.**
