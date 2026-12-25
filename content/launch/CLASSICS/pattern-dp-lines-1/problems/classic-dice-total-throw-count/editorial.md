## Problem

**Count the throws of n dice with k faces that total t.**

```text
Input   Output
2 4 5   4
```

With two dice of four faces, the first die can be 1 to 4 and the second is then fixed, so there are 4 throws.

## Understand The Problem

- Each die shows a number from `1` to `k`.
- The dice are different, so order matters.
- A total that cannot be reached has 0 throws.

> **Note:** The number of throws is k to the power n, far too many to list.

## Coming Up With The Solution

### Example 1: three coins as dice

Take 3 dice with 2 faces and target 4. After one die the totals 1 and 2 have 1 way each. After two, totals 2, 3, 4 have 1, 2, 1. After three, total 4 adds the ways of 3 and 2, which is 2 + 1 = 3.

**Why this example?** Every new row is made only from the row before, which is the whole idea.

### Brute force

Try every throw and add its numbers. That is k to the power n throws, hopeless beyond a handful of dice.

### Optimal

Let `ways[d][s]` be the throws of `d` dice with total `s`. The last die shows some face `f`, so `ways[d][s]` is the sum of `ways[d-1][s-f]` for `f` from 1 to `k`. Trying all faces costs `n · t · k`, about 2.5 billion here. Those cells are neighbours, so keep their sum while `s` moves right: add `prev[s-1]`, and subtract `prev[s-k-1]` once it exists. Only two rows are needed.

## Writing The Solution

Read the input, call `countThrows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-dice-total-throw-count-run]]

The time complexity is O(n · t) and the extra space is O(t).

Common mistake: keeping the running sum in a 32-bit number. It holds up to 1000 large values.

**When each cell is a sum of neighbours in the old row, slide a window.**
