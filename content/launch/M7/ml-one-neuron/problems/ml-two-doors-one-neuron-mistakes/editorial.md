## Problem

**Find the fewest wrong days that one step neuron can have on four counted patterns, and its four answers.**

```text
Input     Output
2         4 0 1 1 1
1 6 5 9   5 0 1 1 1
7 2 1 0
0 5 6 2
9 1 0 4
```

In case 2 the best free choice is 0 1 1 0 with 3 wrong days, but one line cannot make it. The cheapest change is the last answer, 2 days more, which gives 5.

## Understand The Problem

- An answer of 1 is wrong on the `no` days, an answer of 0 on the `yes` days.
- The weights may be negative, so an open door may also speak against the guard.
- Equal results are settled by the smaller four-digit number.

> **Note:** The rule "exactly one is on" is called XOR. It is the famous reason why networks need a second layer.

## Coming Up With The Solution

### Example 1: a week and a half of notes

`yes` is 4 0 1 3 and `no` is 0 2 2 1. Freely we would answer 1 0 0 1 with 0 + 0 + 1 + 1 = 2 wrong days. That needs opposite corners. Changing the third answer costs 1 day more, so the result is 1 0 1 1 with 3 wrong days.

**Why this example?** It shows that the best answer for each pattern alone may be out of reach.

### Brute force

Try many small weights and biases, run each neuron on the four patterns and count its wrong days. It works, but you must trust that your list of weights is long enough.

### Optimal

The four patterns are corners of a square and a neuron is a straight cut. With 1 on two opposite corners, adding the two scores of one pair gives the same sum as adding those of the other, yet one sum must be at least 0 and the other below 0. All other 14 sets can be made. Count each one's wrong days and keep the first smallest.

## Writing The Solution

Read the input, call `fewest_wrong`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Taking the majority of every pattern and never asking whether one line can give all four answers.

**One neuron is one straight cut, and a straight cut cannot pair opposite corners.**
