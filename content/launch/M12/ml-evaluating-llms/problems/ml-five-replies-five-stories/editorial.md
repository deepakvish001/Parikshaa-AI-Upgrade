## Problem

**Turn several replies to a question into one doubt, test whether doubt points at wrong answers, and show as many answers as the goal allows.**

```text
Input                       Output
1                           0.000000000 1.098612289 0.636514168
3 3 0.70 60                 1.000000000 3
1 -5.00 -5.00 -6.00
1.00 0.90 0.80
0.80 1.00 0.75
0.90 0.70 1.00
0 -4.00 -4.00 -4.00
1.00 0.90 0.20
0.30 1.00 0.10
0.10 0.20 1.00
1 -900.00 -900.00 -900.00
1.00 0.10 0.90
0.20 1.00 0.10
0.95 0.00 1.00
```

The three doubts are 0, log 3 and one in between. Two of three answers are right, more than 60 percent, so all may be shown.

## Understand The Problem

- Both directions of `entail` must reach `line`.
- A reply is compared with the first reply of a group only.
- A limit cannot part answers with equal doubt.

> **Note:** Doubt finds guesses, not firm mistakes. A helper that is wrong the same way five times has doubt 0.

## Coming Up With The Solution

### Example 1: two stories

Two replies have logs -1 and -1 minus log 3, and different meanings. Scaled, the chances are 3/4 and 1/4. The doubt is $0.75 \log(4/3) + 0.25 \log 4 = 0.562$. With equal chances it would be 0.693.

**Why this example?** The favourite story lowers the doubt, which a plain count misses.

### Brute force

Compare every wrong with every right answer and try every limit again: 25 million steps for 5,000 questions, and a Python loop for each group.

### Optimal

Walk over the replies, all questions at once: a mask of first replies and the column of `same` tell which group fits. Take away the largest log of each question before the exponent. Sort the doubts of the right answers and find the place of each wrong one from the left and from the right; the mean of both places is the pair score. For the limit take running sums in order of doubt and read them only where the doubt changes.

## Writing The Solution

Read the input, call `hold_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q r^2 + q log q) and the extra space is O(q r^2).

Common mistake: Stopping at the first limit that misses the goal. A wrong answer with doubt 0 spoils the start, and later limits can still reach the goal.

**Count stories, not sentences, and speak only when the stories agree.**
