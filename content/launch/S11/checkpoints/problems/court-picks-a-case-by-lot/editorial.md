## Problem

**Find the expected closing day of every case when a random open case is heard each day.**

```text
Input     Output
4         2.8750000 2.8750000 5.6250000 2.8750000
1 1 3 1
```

The three short cases are alike, so their answers are equal. Each waits for its own hearing and, on average, a part of each other case.

## Understand The Problem

- Only open cases are drawn, so closed cases take no more days.
- The closing day of case `i` equals the number of hearings held by then.
- Ties cannot happen: one hearing a day.

> **Note:** A state made of all remaining hearings is far too large to store.

## Coming Up With The Solution

### Example 1: two cases

Take needs 1 and 2. Case 1 closes on day 1 with chance 1/2, on day 2 with chance 1/4, else on day 3. The average is 1.75, which is its own 1 hearing plus 0.75 hearings of case 2.

**Why this example?** It shows the answer splitting into a share from each other case.

### Brute force

Keep every vector of remaining hearings and average over the next draw. The number of vectors is the product of all needs.

### Optimal

The closing day of `i` is `need[i]` plus the hearings every other case `j` got by then. Expectation adds up, so take one `j` at a time. Draws that go to third cases change neither `i` nor `j`; among the rest, each is a fair coin. Let `f(a, b)` be the expected hearings of `j` (needing `b`) before `i` gets `a`. Then `f(a, b) = (f(a-1, b) + f(a, b-1) + 1) / 2`, with zero when `a` or `b` is zero. Keep one row, and for each `a` add `count[b] · f(a, b)`. Take away `f(need[i], need[i])` once for the case itself.

## Writing The Solution

Read the input, call `closingDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-picks-a-case-by-lot-run]]

The time complexity is O(n + M^2), M is the largest need and the extra space is O(M).

Common mistake: adding the case's own table entry along with `need[i]`.

**When only the sum is asked, look at two items at a time.**
