## Problem

**Move the fewest relatives so that the ages left in the row never go down.**

```text
Input               Output
6                   2
60 25 30 30 22 41
```

Keeping 25, 30, 30 and 41 gives a row of four, and no row of five exists. So two people move.

## Understand The Problem

- The people who stay keep their order.
- Equal ages are allowed.
- A row that is already in order needs no moves.

> **Note:** Moving fewest means keeping the most.

## Coming Up With The Solution

### Example 1: an old person at the start

Take ages 90, 20, 25, 25. If the 90 year old stays, nobody after can stay. If he moves, 20, 25, 25 stay. So the answer is 1.

**Why this example?** It shows that keeping the first person is not always a good idea.

### Brute force

Try every group of people who stay and check its order. For 2000 people that is 2^2000 groups.

### Optimal

Let `keep[i]` be the longest good row that ends with person i. Before i comes any earlier person j with `a[j] <= a[i]`, so `keep[i]` is 1 plus the largest such `keep[j]`, or 1 if there is none. Two loops give it for all i. The largest value is how many can stay, and the answer is `n` minus it.

## Writing The Solution

Read the input, call `fewestToMove`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-row-ask-to-move-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: using `<` where `<=` is needed, which treats equal ages as a fall.

**Fewest removals is the total minus the longest part that is already good.**
