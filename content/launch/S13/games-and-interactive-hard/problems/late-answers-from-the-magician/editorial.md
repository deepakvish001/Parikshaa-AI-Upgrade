## Problem

**Find a number with at most q threshold questions when each answer comes d questions late.**

```text
Input     Output
5 1 4 4   4
          4
          2 3 4 5
```

The numbers are 1 to 5 and answers come one question late. The questions 2, 3, 4 get "no", "no", "yes", so x is 4. The fourth question is only there to hear the third answer.

## Understand The Problem

- `ask(m)` returns the answer to an older question, not to `m`.
- Questions asked only for waiting count too.
- The magician may choose `x` late, so luck does not help.

> **Note:** `q` is given and is the best possible limit, so even one wasted question is too many.

## Coming Up With The Solution

### Example 1: n = 3, d = 2, four questions

Ask 1. No answer comes, so bet on "no" and ask 2. Then ask 3 twice, only to wait. The third question brings the answer for 1: a "yes" gives x = 1. If it is "no", the fourth question brings the answer for 2 and decides between 2 and 3.

**Why this example?** It shows that the second question is useful only if the bet is won.

### Brute force

Halve the range and wait for each answer. That costs d + 1 questions per halving: 120 instead of 87 for n = 10^18 and d = 1.

### Optimal

Let f(t) be the largest range that t questions can solve. For t ≤ d no answer can come, so f(t) = 1. The first question splits the range. When its answer comes, d more questions are already asked. They can lie in one part only for full use. If x is in the other part, they are lost and t − d − 1 questions remain. So f(t) = f(t − 1) + f(t − d − 1). To play it, cut f(t − d − 1) numbers off the low end, bet that x is above, and do the same with t − 1. At the first "yes" go into that small part and start again with the questions that are left. If n is smaller than f(t), imagine more numbers on top; questions above n become n.

## Writing The Solution

Read the input, call `findNumber`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:late-answers-from-the-magician-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: betting on equal halves. A lost bet costs more than a won one, so the halves must not be equal.

**When two answers have different costs, split in the ratio of what each side can still solve.**
