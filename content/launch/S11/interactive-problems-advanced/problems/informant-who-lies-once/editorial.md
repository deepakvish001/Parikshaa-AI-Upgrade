## Problem

**Pin down the code within 26 questions although one answer may be wrong.**

```text
Input   Output
1       4
5 4 2
```

The vault has five codes and the second answer is a lie; the codes that would need two wrong answers die, and only 4 survives.

## Understand The Problem

- A code dies only when two answers are against it.
- The same question may be asked again, but it costs a new question.
- For n up to a million, 26 questions are just enough for a good split, and far too few for repeating every question.

> **Note:** One lie makes the answers unreliable, but the order of thresholds still keeps the survivors in few intervals.

## Coming Up With The Solution

### Example 1: three codes

Take codes 1, 2, 3 and ask "at most 1". A yes leaves code 1 clean and codes 2 and 3 with one answer against them. A no does the opposite. Clean codes weigh more than marked ones, because they can still go wrong once. The next thresholds balance these weights until a single code is left.

**Why this example?** It shows that the states of the codes matter, not only how many remain.

### Brute force

Ask every binary search step three times. With 20 steps that is up to 60 questions, far above 26.

### Optimal

Keep every surviving code in one of two states: clean, or with one answer against it. With q questions left, a clean code can have q + 1 different lie histories and a marked one only 1, so give them weights q + 1 and 1. A good question makes the two possible total weights as equal as possible, so the total halves each time. The survivors are a few intervals with a state, and the yes weight grows with the threshold, so walk the intervals to find the threshold that reaches half.

## Writing The Solution

Read the input, call `findCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:informant-who-lies-once-run]]

The time complexity is O(q^2) per vault with q = 26 and the extra space is O(q).

Common mistake: splitting the surviving codes in half by count, or trusting a confirmed answer.

**When answers can lie, balance the number of stories still possible, not the number of codes.**
