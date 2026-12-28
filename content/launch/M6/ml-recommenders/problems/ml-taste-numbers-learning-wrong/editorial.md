## Problem

**Repair a card-by-card training loop so that both rows of a card learn from the old values and the start tables stay whole.**

```text
Input               Output
1                   1.01347500
1 1 2 1 1 0.1 0.1   1.14000000 0.64500000
0 0 3               1.14000000 1.06500000
1.0 0.5
1.0 1.0
```

The magazine's row must use the passenger's old numbers 1 and 0.5, which gives 1.14 and 1.065; the broken program used 1.14 and 0.645 and got 1.161 and 1.08675.

## Understand The Problem

- The two updates belong to one moment: both slopes are taken at the same point.
- $\lambda$ pulls every number of the two rows a little towards 0 at each card.
- A row without a card never moves.

> **Note:** The broken program still learns, and its error falls too. That is why this mistake lives long: nothing crashes, only the numbers are not those of the rule. A check by hand on one card finds it.

## Coming Up With The Solution

### Example 1: one card, one number

p = 1, q = 2, r = 4, rate 0.1, shrink 0. The guess is 2, so e = 2. New p = 1 + 0.1 · 2 · 2 = 1.4. New q = 2 + 0.1 · 2 · 1 = 2.2, with the old p. With the new p it would be 2 + 0.1 · 2 · 1.4 = 2.28.

**Why this example?** With one number everything can be done in the head, and the two answers differ clearly.

### Brute force

Use plain lists and build a new list for each row. Nothing old is ever overwritten, so the mistake cannot happen. It is as many steps, only slower ones.

### Optimal

Copy `P` and `Q` at the top. For each card take a copy of the passenger's row, compute the error, change the passenger's row in the table, then change the magazine's row with the copy. The magazine's row needs no copy, because it is changed last. The error of a round is one array expression over all cards.

## Writing The Solution

Read the input, call `learn_tastes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · n · k) and the extra space is O((passengers + magazines) · k).

Common mistake: Believing that `p = P[u]` makes a new array. With a whole-number index NumPy gives a view, and `+=` writes through it. With a list of indexes it would be a copy.

**Before you write into a row, ask who still needs its old value.**
