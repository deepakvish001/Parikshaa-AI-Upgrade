## Problem

**Grow a tree to a fixed number of leaves in two ways and report which nodes were opened and where every farm ends.**

```text
Input               Output
1                   2 0 2
8 1 3 1             9.333333
1 1 2 2 4 4 30 44   1 1 1 1 1 1 3 4
1                   2 0 1
2                   99.000000
3                   3 3 3 3 4 4 2 2
4
5
6
7
8
```

After the first cut two leaves wait, with gains 8.333333 and 98. Only one more may be opened. The richest style takes 98 and ends at 9.333333; the level style goes left first and keeps the 98.

## Understand The Problem

- A budget of `k` leaves means at most `k - 1` openings.
- Numbers are given in the order of birth, left before right.
- A leaf that cannot be cut stays a leaf in both styles.

> **Note:** The richest style is greedy too. A leaf with a small gain now may hide a large gain one step later.

## Coming Up With The Solution

### Example 1: five farms

Yields 0, 2, 0, 20, 30, budget 3. The root is cut after farm 3: node 1 has 0, 2, 0 and node 2 has 20, 30. Their gains are 2/3 and 50. Richest opens node 2 and keeps an error of 8/3. Level opens node 1 and keeps an error of 52.

**Why this example?** One noisy corner holds almost all the error, which is where the styles differ most.

### Brute force

Before each step find the best cut of every leaf again. With 300 leaves that is about 45,000 cut searches.

### Optimal

Opening a leaf changes no other leaf, so a best cut is worked out once, at birth, about 600 times in all. Keep the waiting leaves with their rows and cuts. Richest picks the largest gain, level picks the smallest number, because numbers grow from top to bottom and from left to right there.

## Writing The Solution

Read the input, call `grow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d n log n) for each level of the tree, plus O(budget^2) and the extra space is O(n d).

Common mistake: Following only the two newest leaves. That runs down one branch and forgets an older leaf that has become the richest.

**Keep every waiting leaf in one list; the style is only the rule that picks from it.**
