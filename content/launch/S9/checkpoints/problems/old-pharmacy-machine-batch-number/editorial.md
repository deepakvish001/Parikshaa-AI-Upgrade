## Problem

**Find a hidden number with yes or no questions when one answer may be false.**

```text
Input    Output
2        7
10 7 0   1
1 1 0
```

In the first box of sample 1 every answer is true, so halving the range from 1 to 10 reaches 7.

## Understand The Problem

- The false answer can come at any question, or never.
- The limit is about two questions for every halving, not three.
- `x` and `w` are for the given code only.

> **Note:** Two equal answers cannot both be false, because only one answer in the whole box can be.

## Coming Up With The Solution

### Example 1: a lie at the second step

Take `n = 8`, `x = 6`, third question false. Ask about 4 twice: no, no, so the range is 5 to 8. Ask about 6: the first answer is a false no, the second is yes. A third question says yes, so the range is 5 to 6. Now one question about 5 is enough: no, so the number is 6.

**Why this example?** It shows the only moment where an extra question is spent.

### Brute force

Binary search, asking every question three times and taking the majority. It is always right, but it needs about `3t` questions, more than the limit.

### Optimal

Binary search on the number. While no lie has been seen, ask each question twice. If the answers agree, they are true, so halve the range. If they differ, one of them is the lie. Ask a third time: that answer is true. The machine has used its lie, so every later step needs one question. There are at most `t` steps with two questions each and only one extra question, so `2t + 1` in all.

## Writing The Solution

Read the input, call `findBatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:old-pharmacy-machine-batch-num-run]]

The time complexity is O(log n) per box and the extra space is O(1).

Common mistake: asking three times at every step. It is safe but breaks the limit for large `n`.

**A single lie can be caught by repeating, and once caught you can trust everything.**
