## Problem

**Cut the strip into mirrored pieces with the smallest total price of cuts.**

```text
Input     Output
aabab     3
5 3 4 9
```

For `aabab` with prices 5, 3, 4, 9, one cut after square 2 gives `aa` and `bab` for 3. The other valid choices, such as `a`, `aba`, `b`, cost 5 + 9 = 14. So 3 is the smallest.

## Understand The Problem

- A cut lies between two squares and has its own price.
- Every piece must read the same from both ends.
- One square is always mirrored, so some answer always exists.

> **Note:** You minimise the money, not the number of cuts.

## Coming Up With The Solution

### Example 1: two cheap cuts beat one costly cut

Take `abab` with prices 1, 1000, 1. A cut after square 3 gives `aba` and `b` and costs 1. A cut after square 1 gives `a` and `bab` and also costs 1. The cut after square 2 is useless, as `ab` is not mirrored.

**Why this example?** It shows that the prices, not the count of cuts, decide the choice.

### Brute force

Try every set of cut places, 2 to the power n − 1 sets. For 2000 squares that can never finish.

### Optimal

Let `best[j]` be the cheapest way for the first squares up to `j`. The last piece starts at some `i` and must be mirrored; before it there is `best[i-1] + c[i-1]`, or nothing if `i` is the first square. Whether `i..j` is mirrored follows from the inside stretch `i+1..j-1`, so one row of true or false values is enough.

## Writing The Solution

Read the input, call `cheapestCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:binding-strip-cheapest-mirrore-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: first minimising the number of cuts and then the price among them.

**Decide the last piece, and check mirrors from the inside out.**
