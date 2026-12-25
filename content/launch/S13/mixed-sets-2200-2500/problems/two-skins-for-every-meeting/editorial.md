## Problem

**Rebuild the splits of all meetings from the totals with as few even splits as possible.**

```text
Input     Output
4         1
2 3 5 2   .002
          2.10
          21.2
          020.
```

The total is 12, which is right for 6 meetings. Two numbers are odd, 3 and 5. So one even split, between traders 2 and 3, is needed, and it is enough.

## Understand The Problem

- Any k traders share k(k-1) skins at their own meetings, so the k smallest numbers add up to at least that.
- An odd number needs an odd number of even splits.
- Any best book is accepted.

> **Note:** When the first point holds for all k and the total is n(n-1), a book always exists.

## Coming Up With The Solution

### Example 1: four equal numbers

Take 3, 3, 3, 3. Pair 1 with 2 and 3 with 4. Round to 2, 4, 2, 4 skins, so 1, 2, 1, 2 wins. A table of wins with these numbers exists. Then the meetings 1-2 and 3-4 become even: 2 even splits.

**Why this example?** All numbers are odd, so every trader is in a pair.

### Brute force

Each meeting has 3 results. For 10 traders that is already 3^45 books.

### Optimal

At least half of the odd numbers is needed. Sort them and pair neighbours. Give the larger 1 more and the smaller 1 less. A prefix that cuts a pair has an odd sum, so it was at least k(k-1) + 1 and still fits. Now build wins: the strongest beats the weakest and loses to the strongest others. If the smaller partner x beat the larger y, then y has more wins, so some z lost to y and beat x. Turn the triangle x, y, z around: no total changes and y beats x. Now make their meeting even.

## Writing The Solution

Read the input, call `splitSkins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-skins-for-every-meeting-run]]

The time complexity is O(n^2 log n) and the extra space is O(n^2).

Common mistake: pairing odd numbers in input order. The rounded numbers may then fit no table.

**Let parity give the bound, then round neighbours so that the old condition survives.**
