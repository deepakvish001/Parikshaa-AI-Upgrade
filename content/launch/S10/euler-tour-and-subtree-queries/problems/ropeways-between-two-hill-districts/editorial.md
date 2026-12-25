## Problem

**For every pair of villages, count the ropeways between their two districts.**

```text
Input         Output
7 5 3         3
1 1 2 2 3 3   3
4 6           1
5 7
4 5
2 3
6 1
2 3
1 2
5 4
```

Districts of 2 and 3 are separate, and three ropeways cross. Village 2 is inside village 1, so district 1 loses villages 2, 4 and 5.

## Understand The Problem

- A district is all villages below a village, minus the other district if that one is inside it.
- The two districts never share a village.
- Several ropeways between the same villages each count.

> **Note:** The upper village can be `x` or `y`. Both cases need the cut.

## Coming Up With The Solution

### Example 1: a line with one branch

Take villages 1, 2, 3 in a line and village 4 under village 1. Visit numbers are 1, 2, 3, 4. District 2 is the range 2 to 3, and district 4 is the range 4 to 4. A ropeway 3-4 is the point (3, 4), inside that rectangle.

**Why this example?** It shows that a range of numbers stands for a whole district, so one ropeway test becomes a point test.

### Brute force

For each query test every ropeway. That is about 875 million tests with tree walks, far too slow.

### Optimal

Number the villages in the order of a depth-first walk. The villages below `v` get one unbroken range. An outer district is its range with the inner range cut out, so it is at most two ranges. Turn each ropeway into the two points (first end, second end) and (second end, first end). A query then asks for the points whose first number is in the range of one district and second number in the other. The districts do not meet, so each ropeway counts once. Answer all queries together: move along the first number, add points to a Fenwick tree, and take the count at the end of a range minus the count before it.

## Writing The Solution

Read the input, call `districtRopeways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeways-between-two-hill-dist-run]]

The time complexity is O((n + m + q) log n) and the extra space is O(n + m + q).

Common mistake: cutting out the inner district only when it belongs to `y`.

**Two subtrees make a rectangle.**
