## Problem

**Find the one position that makes the carrying of all houses plus the digging as small as possible.**

```text
Input      Output
2          5.000000 17.500000
3 8 1.00   2.000000 11.500000
4 0 10
3 1 1
2 5 1.00
9 2
1 5
```

At 5 the four buckets on the left pull with 4, the one on the right with 1, and the pipe with 3 to the right, so nothing moves the tap.

## Understand The Problem

- Carrying grows evenly with distance, digging grows faster and faster.
- The answer may be a house, a point in a gap, or a point outside all houses.
- The order of the houses in the input means nothing.

> **Note:** Without the pipe the answer is the middle house by buckets. With a very strong pipe it is the pipe end. This problem lives between the two.

## Coming Up With The Solution

### Example 1: three houses and a gentle pipe

Houses 0, 2, 6 with 1, 1, 3 buckets, a = 3, c = 1. Just after house 0 the slope is 1 - 4 - 3 = -6. After house 2 it is 2 - 3 - 1 = -2. After house 6 it is 5 + 3 = 8. The gap before 6 has its flat point at 3 + 1 = 4, which is earlier than 6. The tap stands at 4.

**Why this example?** The slope changes sign at a house, yet the answer is in the gap before it.

### Brute force

Try every house and the flat point of every split, each time with the full cost. With 50,000 houses that is billions of steps.

### Optimal

The slope never falls from left to right, so it crosses zero once. Sort the houses; running sums give the slope just after each. Take the first that is not below zero. Before that house, the gap's flat point is `a - S / c`. Take the smaller of the two; past the last house only the flat point is left.

## Writing The Solution

Read the input, call `tap_spot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Trying only houses, as one may do when nothing but distances counts.

**When a cost bends only upwards, look for the place where its slope changes sign.**
