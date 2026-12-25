## Problem

**For each question, find the smallest fine ceiling with which students l to r pay at least T.**

```text
Input           Output
5 4             33
40 10 70 0 25   69
1 5 101         -1
1 3 119         1
2 4 81
3 3 1
```

The five fines of the first question are 40, 10, 70, 0 and 25. At ceiling 33 they pay 33, 10, 33, 0 and 25, which is 101. The second question needs ceiling 69, since 10 + 40 + 69 = 119.

## Understand The Problem

- A student never pays more than the fine, and never more than the ceiling.
- The ceiling may be 0 or any whole number.
- The answer is -1 only when the full fines are not enough.

> **Note:** Sums reach 3 × 10^13, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: six students sorted by fine

The fines in order are 2, 3, 5, 9, 12, 20 and we need 34. With ceiling 5 the total is 2 + 3 + 5 × 4 = 25, too little. With ceiling 9 it is 2 + 3 + 5 + 9 × 3 = 37, enough. So the ceiling lies above 5 and at most 9. The three small fines give 10, and three students share the missing 24, so C = 8.

**Why this example?** Once the two neighbouring fines are known, the answer is one division with rounding up.

### Brute force

Sort the fines of each range and walk up them. With 20000 questions over 30000 students that is far too slow.

### Optimal

The money collected grows with C. If the ceiling equals a fine value v, the money is the sum of the smaller fines plus v times the number of others. So we only look for the first fine, in value order, at which this reaches T. Build a segment tree whose leaves are the students from smallest fine to largest. Each node keeps its roll numbers sorted and the prefix sums of their fines, so two binary searches give how many of l..r are inside and how much they owe. Descend from the root: test the ceiling equal to the largest fine of the left child. If enough, go left; otherwise count the left child as fully paid and go right. At the leaf, divide the missing money by the students left, rounding up.

## Writing The Solution

Read the input, call `fineCeilings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fine-ceiling-to-collect-target-run]]

The time complexity is O((n + q log n) log n) and the extra space is O(n log n).

Common mistake: rounding the division down, which collects less than T.

**Sort by value, keep positions inside the nodes, and one descent finds the border.**
