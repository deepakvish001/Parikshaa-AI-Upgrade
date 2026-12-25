## Problem

**List the k weakest safes within m + 40000 questions.**

```text
Input            Output
5 2              2 4
40 10 30 10 20
```

The two weakest safes are 2 and 4, both with strength 10, so they are listed by number.

## Understand The Problem

- `ask(i, c)` only says whether safe `i` opens at current `c`.
- Finding one exact strength costs about 30 questions.
- The limit allows one test per safe and about 1300 full searches.

> **Note:** The comparison with a kept safe must also respect the numbers, not only the strengths.

## Coming Up With The Solution

### Example 1: one test is enough to reject

Suppose k = 1 and the best so far is safe 5 with strength 12. For safe 8, a larger number, ask current 11: if it stays shut, it cannot win. For safe 2, a smaller number, ask current 12: opening at 12 is enough to beat safe 5.

**Why this example?** The two questions differ by one because of the tie rule.

### Brute force

Search the exact strength of every safe and sort. With 80000 safes that is about 2.4 million questions, far above 120000.

### Optimal

Keep the k weakest seen, in order of strength and number. A new safe needs one question to see whether it beats the last of them: current equal to that strength if its number is smaller, else one less. Only then binary search its strength and insert it. In a random order the j-th safe belongs among the best k with probability at most k / j, so the expected number of searches is about k times (1 + ln(m / k)), a few hundred here.

## Writing The Solution

Read the input, call `cheapestSafes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-safes-random-order-run]]

The time complexity is O(m + k^2 log(m / k) log V) expected questions and work and the extra space is O(m).

Common mistake: visiting from 1 to m, where falling strengths force a search every time.

**A cheap test against what you hold, in random order, makes expensive work rare.**
