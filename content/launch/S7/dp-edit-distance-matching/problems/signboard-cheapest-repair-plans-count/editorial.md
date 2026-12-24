## Problem

**Find the least cost to repaint the board and the number of plans with that cost.**

```text
Input   Output
chaat   1 2
chat
```

`chaat` becomes `chat` with one scrape, and either `a` can be the one. So the answer is `1 2`.

## Understand The Problem

- A plan is which letters are matched with which.
- Kept letters cost nothing, everything else costs 1.
- The count is taken modulo `1000000007`.

> **Note:** Equal letters do not force a match; another plan with the same cost can skip it.

## Coming Up With The Solution

### Example 1: a repeated letter

Take `aa` to `a`. One scrape is needed. Scraping the first `a` and keeping the second, or the other way round, gives 2 plans. Repainting is never useful here.

**Why this example?** It shows that the same cost and the same result can come from different matchings.

### Brute force

Follow every chain of moves and count the cheapest ones. With 1000 letters there are far more chains than anyone can visit.

### Optimal

Fill the cost table as usual. Next to it keep the number of ways. For each cell, look at the diagonal, the cell above and the cell to the left, add the price of the move, and take the smallest. Add the ways of all neighbours that reach it. The empty-word borders have one way each.

## Writing The Solution

Read the input, call `repairPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signboard-cheapest-repair-plan-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: skipping the other moves when the last letters are equal.

**To count optimal answers, carry a second table and add on every tie.**
