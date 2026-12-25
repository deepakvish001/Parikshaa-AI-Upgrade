## Problem

**In a range of days, find the best sum of a stretch from which one day may be struck off, while records change.**

```text
Input      Output
4 3        13
5 -8 6 2   13
2 1 4
1 2 -1
2 1 4
```

Keeping all four days and striking off the -8 gives 13, more than any stretch without a removal.

## Understand The Problem

- A type 1 event corrects one day.
- A stretch is consecutive days, and at most one of them is dropped.
- At least one day must stay in the score.

> **Note:** Choosing the best stretch first and then dropping its worst day is not enough, because a removal can make a longer stretch worth taking.

## Coming Up With The Solution

### Example 1: a deep hole

Take 9, -30, 4, 4, -3, 4. Without a removal the best is 9, the stretch 4, 4, -3, 4. With one removal, that stretch can drop -3 and give 12. The stretch from 9 to the end cannot pay for -30 and -3 both, but dropping -30 gives 9 + 4 + 4 - 3 + 4 = 18.

**Why this example?** The removal changes which stretch is best.

### Brute force

Try all stretches and all removals: about n^3 work per question.

### Optimal

Let empty parts count as 0 for a moment. A node keeps its total, its smallest negative day, and the best start, end and inside values, plain and with one removal. A start with removal is the left child's, or the whole left plus a start of the right with removal, or the whole left minus its smallest day plus a plain start of the right. Ends are the mirror. A crossing stretch removes a day either in the left end or in the right start. Merge the covering nodes of the question from left to right. If the largest day is not positive, the answer is that day.

## Writing The Solution

Read the input, call `bestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meter-audit-forgive-one-day-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: returning 0 when every day is negative.

**One allowed removal doubles the node: each best value gets a second copy.**
