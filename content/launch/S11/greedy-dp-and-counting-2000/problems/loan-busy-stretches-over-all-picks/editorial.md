## Problem

**Add the number of busy stretches over all picks of `k` loans.**

```text
Input   Output
3 2     5
1 2
3 4
7 8
```

Loans 1 and 2 touch and make one stretch. The other two picks make two stretches each, so the sum is 5.

## Understand The Problem

- Days are whole numbers, so loans on days `1..2` and `3..4` leave no gap.
- Picks are by loan number, so equal loans make different picks.
- The sum can be huge, so it is printed modulo `1000000007`.

> **Note:** A stretch has exactly one first day. Counting first days counts stretches.

## Coming Up With The Solution

### Example 1: two loans with the same start

Take loans 2..3, 2..5 and 6..7 with `k = 2`. Day 2: no loan is open on day 1, and 2 loans start here. All picks number 3, picks using neither start number 0, so day 2 gives 3. Day 6: one loan is open on day 5. Picks from the other 2 loans number 1, picks that also avoid the loan starting on 6 number 0, so it gives 1. The sum is 4.

**Why this example?** Two loans share a start day, which is where counting loan by loan goes wrong.

### Brute force

Try each of the `C(n, k)` picks and merge its loans. With 40000 loans the number of picks has thousands of digits.

### Optimal

A stretch begins on day `d` exactly when no picked loan is open on `d − 1` and some picked loan starts on `d`. Let `c` loans be open on `d − 1` and `s` loans start on `d`. The count of such picks is `C(n − c, k) − C(n − c − s, k)`. The loans starting on `d` are not among the `c`, so the subtraction is safe. Sort the starts and the ends: two pointers give `c` for every start day.

## Writing The Solution

Read the input, call `totalStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loan-busy-stretches-over-all-p-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: handling loans with the same start one by one, which counts the same pick twice.

**To count blocks over many picks, count the places where a block can begin.**
