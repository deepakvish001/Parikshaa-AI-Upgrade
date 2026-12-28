## Problem

**Find how much quizzes, seeds, their pairing, questions and the rest add to the spread of scores, and split a budget so that the mean is as exact as possible.**

```text
Input          Output
2              85.000000000000 0.000000000000 -2.000000000000 -1.000000000000 4.000000000000
2 2 2          4.716990566028 4 1 1
10 10 1 1 60   -20.166666666667 -2.333333333333 4.500000000000 65.500000000000 0.583333333333
70 74          2.433371384786 2 1 9
72 72
60 58
58 60
2 2 3
20 5 2 1 100
50 60 70
52 63 71
54 58 66
51 57 63
```

In case 1 the two quiz means are 72 and 59, far apart, while seeds agree. More seeds or more questions would only make the same two quizzes more exact, so the split has many quizzes, one seed and one question.

## Understand The Problem

- All seeds answer the same questions, so an unlucky choice of questions hits every seed.
- A negative estimate means the table shows no sign of that part.
- Report the negative number, but plan with 0.

> **Note:** With three seeds and thousands of questions, an error bar that divides by the root of the number of all scores is far too short.

## Coming Up With The Solution

### Example 1: two quizzes, two seeds, two questions

Say the five quotients are 100, 12, 8, 5 and 3. The rest is 3. Questions: (5 − 3) / 2 = 1. Pairing: (8 − 3) / 2 = 2.5. Seeds: (12 − 8) / 4 = 1. Quizzes: (100 − 8 − 5 + 3) / 4 = 22.5. With 4 quizzes, 2 seeds and 1 question the squared error is 22.5/4 + 1/2 + 2.5/8 + 1/4 + 3/8 = 7.0625, the error 2.66.

**Why this example?** It shows why 3 is added back: both 8 and 5 already hold it.

### Brute force

Plain loops give the sums. The plan tries every count of quizzes, seeds and questions; with thousands of each that is far too many splits.

### Optimal

Each term lives in the sums that can see it. In a quotient a variance counts as often as scores share the same copy of its term: a quiz is shared by S·I scores, a question by S, a pairing by I. The rest stands alone in the fifth, so solve from there. In the plan the mean averages D' copies of the quiz term, S' of the seed term, D'·S' of the pairing, D'·I' of the question and D'·S'·I' of the rest. No variance counts as negative, so more questions never hurt: for each D' and S' take the largest I' that fits, for all S' at once.

## Writing The Solution

Read the input, call `best_split`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(D S I + (budget / quiz) · (budget / seed)) and the extra space is O(D S I + budget / seed).

Common mistake: Dividing by the number of all scores. Ten thousand answers from one seed are still one seed.

**Buy more of what varies, not more of what is cheap.**
