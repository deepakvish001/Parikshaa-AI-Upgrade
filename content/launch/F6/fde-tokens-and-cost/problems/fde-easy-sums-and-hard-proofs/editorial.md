## Problem

**Begin with the cheap model only in topics where that saves money, and never hand out an answer that failed the check.**

```text
Input
1
{"cheap_cost": 10, "strong_cost": 100, "trial": 2, "questions": [{"id": "Q1", "topic": "proof", "cheap": "so AB = CD", "strong": "SAS", "right": "SAS"}, {"id": "Q2", "topic": "proof", "cheap": null, "strong": "RHS", "right": "RHS"}, {"id": "Q3", "topic": "proof", "cheap": "ASA", "strong": "ASA", "right": "ASA"}]}

Output
{"cheap_calls": 2, "results": [{"answer": "SAS", "by": "strong", "id": "Q1"}, {"answer": "RHS", "by": "strong", "id": "Q2"}, {"answer": "ASA", "by": "strong", "id": "Q3"}], "spent": 320, "strong_calls": 3}
```

The cheap model fails both trial proofs. A third try would be expected to cost 110 against 100, so Q3 goes straight on.

## Understand The Problem

- A failed cheap answer costs both calls. That is the price of trying.
- The record belongs to the topic; an average over all topics hides the bad ones.
- A checked answer is what makes the cheap model safe. Its own word "I am sure" is no check.

> **Note:** A topic that once goes straight to the strong model stays there, because its record no longer grows. In real use, send one question in fifty to the cheap model again: models get better.

## Coming Up With The Solution

### Example 1: prices 3 and 10

After 5 tries 2 passed. Ten such questions would cost 10 × 3 + 6 × 10 = 90 against 100, so go on with the cheap one. After 7 tries still 2 passed: 7 × 3 = 21 against 2 × 10 = 20, so stop.

**Why this example?** The cheap model is right less than half the time here and still saves money, until its share falls below 3 in 10.

### Brute force

Before each question read the whole diary of the topic and compare two fractions. It is right, and with 1000 questions the diary is read 1000 times.

### Optimal

Keep tries and passes for each topic. Beginning cheap is worth it when `cheap_cost + (n - ok) / n * strong_cost < strong_cost`. Multiply by `n`, and it becomes `cheap_cost * n < strong_cost * ok`, in whole numbers.

## Writing The Solution

Read the input, call `solve_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per question and the extra space is O(k).

Common mistake: Asking whether the cheap model is right more often than wrong. With prices of 1 and 100 it is worth trying at one success in twenty, and with 90 and 100 not even at two in three.

**The prices decide how often a cheap model must be right.**
