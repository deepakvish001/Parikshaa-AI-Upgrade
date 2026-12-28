## Problem

**Choose the k best-scored tutors for every question and mix their answers with weights that add up to 1.**

```text
Input         Output
1             0 2 3.000000
2 2 3 1 2     1 2 4.924234
1.0 0.0
0.0 2.0
2.0 0.0 2.0
0.0 1.0 0.5
1
0
0
3
5
1
```

Question 0 gives tutors 0 and 2 the same score 2, so each has weight 0.5 and the answers 1 and 5 mix to 3.

## Understand The Problem

- `X @ R` has one row a question and one column a tutor.
- The softmax sees only the chosen scores. The others are left out completely.
- The order of the chosen tutors is part of the output, so the tie rule matters.

> **Note:** Real models work this way to be large and still cheap: with 32 tutors and k = 2, only 2 tables work on each token.

## Coming Up With The Solution

### Example 1: one question, three tutors

The scores are 3, 2 and 1, and k is 2. Tutors 0 and 1 are chosen. Take 3 off: the exponents are 0 and -1, exp gives 1 and 0.367879, and the weights are 0.731059 and 0.268941. If the tutors answer 10 and 20, the result is 12.689414.

**Why this example?** With a softmax over all three, the weights would be 0.665241 and 0.244728. They add up to 0.909969, and the answer would shrink to 11.546979.

### Brute force

Go through the questions one by one, look for the best unused tutor k times, and add the answers number by number. With 8,000 questions, 32 tutors and 8 features that is millions of slow Python steps.

### Optimal

Compute all scores with one product. Sort the negated scores with a stable sort and keep the first k columns: equal scores stay in the order of their numbers. Collect the chosen scores, take off the first one in each row, use exp and divide by the row's sum. Then let each question meet only its chosen tables and add up the weighted answers.

## Writing The Solution

Read the input, call `ask_tutors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n E (d + log E) + n k d m) and the extra space is O(n (E + k d m)).

Common mistake: Reversing an upward sort. It also puts the largest score first, but it turns the order of equal scores around.

**Choose first, then share the weight among the chosen only.**
