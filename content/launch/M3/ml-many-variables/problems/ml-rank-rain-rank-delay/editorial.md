## Problem

**Replace every value by its place in its own list, equal values sharing the average, and measure how the two lists of places go together.**

```text
Input            Output
1                0.872082
5
10 20 20 35 90
5 8 6 20 19
```

The two days with 20 mm share places 2 and 3, so each has 2.5. The products then add to 8.5 and the answer is 8.5 / sqrt(95).

## Understand The Problem

- Only the order counts: a delay of 25 or 900 minutes is the same if it is the longest.
- The mean place is always (n + 1) / 2, with or without ties.
- A list of equal values has all its places at the mean, so the bottom is 0 and the rule says 0.

> **Note:** The answer is 1 for every rising link, also a curved one. The correlation of the sizes is 1 only on a straight line.

## Coming Up With The Solution

### Example 1: four evenings

Rain 0, 0, 0, 6 has the places 2, 2, 2, 4. Delay 3, 8, 5, 9 has 1, 3, 2, 4. Around 2.5 the products add to 3, the squares to 3 and 5, so the answer is 3 / sqrt(15), about 0.77.

**Why this example?** Dry days are equal in real data, so a large group of ties is the usual case.

### Brute force

For every value, count the smaller and the equal ones. With 50,000 days that is 5 billion comparisons for the two lists.

### Optimal

Sort the different values and count each. The running sum of counts is the last place of each group, and half of (size - 1) below it is the average place. Hand it back to each day and use the correlation formula on the places.

## Writing The Solution

Read the input, call `order_match`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking the position after sorting as the place. Two equal days then get different places, and the answer depends on which was written first.

**Turn sizes into fair places first; the rest is the usual correlation.**
