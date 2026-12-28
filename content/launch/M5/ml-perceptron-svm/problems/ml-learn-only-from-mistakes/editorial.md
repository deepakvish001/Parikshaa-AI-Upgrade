## Problem

**Train a yes or no rule that changes only after a wrong guess, and report how many mistakes each pass had.**

```text
Input    Output
2        2 2 1 0
3 2 5    1 4 -3
2 1 1    2 2
1 3 -1   0 0
3 0 1
2 1 2
1 1
1 -1
```

The first three passes have 2, 2 and 1 mistakes; the fourth has none, so the bias 1 and the weights 4 and -3 stay.

## Understand The Problem

- A score of 0 is a mistake, so the first seed always changes the rule.
- A change is used at once, for the very next seed.
- The list ends with 0 only when a clean pass was reached in time.

> **Note:** If some line splits the two labels, a clean pass always comes in the end. If no line does, the mistakes never stop, and only the limit `passes` ends the loop.

## Coming Up With The Solution

### Example 1: two seeds and one number

Seeds 2 (label 1) and 1 (label -1). Seed 2 scores 0: weight 2, bias 1. Seed 1 scores 3 but its label is -1: weight 1, bias 0. In the next pass seed 2 scores 2 and is right, seed 1 scores 1 and is wrong again.

**Why this example?** It shows that fixing one seed can leave another one wrong, so one pass is rarely enough.

### Brute force

Follow the steps with plain lists. Each seed costs `d` multiplications, which is fine here but slow in plain Python.

### Optimal

The two kinds of mistake need one test only: `y` times the score is at most 0. Adding `y` times the row raises that product for this row by the squared length of `x` plus 1, so each change pushes in the right direction. NumPy does the sum over the `d` numbers. The walk over the rows must stay a loop, because each score may depend on the change just before it.

## Writing The Solution

Read the input, call `learn_from_mistakes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d · passes) and the extra space is O(d).

Common mistake: Scoring a whole pass with the old weights. That is a different way of training and gives other weights.

**No mistake, no change; a mistake moves the rule by one row.**
