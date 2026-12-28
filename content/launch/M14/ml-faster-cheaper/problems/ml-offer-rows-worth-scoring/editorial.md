## Problem

**Find the k best offers for each customer, and count how many rows the careful walk would score.**

```text
Input     Output
1         0 2 3
4 2 2 2   0 3 4
3 0
0 5
2 2
1 0
2 1
0 -1
```

For customer (2, 1) three rows reach the limit of the final worst score 6, and the last row does not; for (0, -1) the worst kept score is 0, which every limit reaches.

## Understand The Problem

- The limit is the length of the customer times the length of the row.
- Equal is not less: a row that can only tie is still scored, because it may have the smaller number.
- A worst score of zero or below never stops the walk.

> **Note:** Direction decides the score too, so the walk saves most when a few rows are much longer than the others. With rows of nearly one length it saves almost nothing.

## Coming Up With The Solution

### Example 1: one customer, four offers

Lengths 10, 6, 5, 2, customer length 1, k = 1, scores 4, 5, 3, 2. After the first row the worst is 4 and the next limit 6: go on. Now the worst is 5 and the next limit is 5, not less: go on. The next limit is 2: stop. Three rows were scored.

**Why this example?** It has a better row in second place and an equal limit in third.

### Brute force

Walk row by row in Python. With 20,000 rows and 2,000 customers this can be 40 million slow steps.

### Optimal

Limits fall and the worst kept score rises, so a true check stays true. Score a block of the longest rows at once, and double it until the check holds at its end. Then the k-th score W is final. A row before the stop has a limit of at least W: otherwise the k rows that give W would all be earlier, and the walk would have stopped already. So `looked` is the number of rows with limit at least W, found by one binary search. Compare squares of whole numbers to stay exact.

## Writing The Solution

Read the input, call `best_offers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + m · n · d) at worst, far less when the limit stops the walk early and the extra space is O(n · d).

Common mistake: Squaring a negative worst score. Then -50 looks like 50 and the count comes out too small.

**A bound that only falls and a goal that only rises cross once, so you may look for the crossing in big steps.**
