## Problem

**For each question, add up the interest of earlier registered claims of the asked courts.**

```text
Input      Output
6          25
1 3 2 5    55
2 8 1 3    51
1 10 1 2
1 6 3 1
2 12 1 3
2 12 2 3
```

Question 1 comes when only the court 2 claim is in the register, so the total is 25. Later claims do not change it.

## Understand The Problem

- A claim counts only if it was registered before the question.
- It also needs `d ≤ D` and a court inside `L..R`.
- Totals pass 32 bits.

> **Note:** Claims can arrive in any day order, so you cannot just keep a running sum by day.

## Coming Up With The Solution

### Example 1: two claims and two questions

Register day 4, court 1, rate 10. Register day 1, court 2, rate 3. Ask day 6 for courts 1 to 2: the rate sum is 13 and the sum of rate times day is 43, so 6 × 13 − 43 = 35. Ask day 2: only the second claim matches, 2 × 3 − 3 = 3.

**Why this example?** One formula serves every day D, with just two sums.

### Brute force

Look at all earlier claims for each question. With 36000 entries that is about 300 million checks.

### Optimal

w × (D − d) equals D·w − w·d. So the total is D times the sum of w, minus the sum of w·d, and D does not enter the stored sums. Three things limit a claim: entry order, day and court. Split the entry list into halves. Claims of the left half can serve questions of the right half. Sort both halves by day, add claims with day at most D into two Fenwick trees on courts, then ask the range. Do this for halves of size 1, 2, 4 and so on, and empty the trees after each step.

## Writing The Solution

Read the input, call `interestDue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-interest-on-late-claims-run]]

The time complexity is O(q log q log C) and the extra space is O(q + C).

Common mistake: forgetting to clear the trees, or multiplying w and d in 32 bits.

**If a value depends on the question, open the formula so that stored sums do not.**
