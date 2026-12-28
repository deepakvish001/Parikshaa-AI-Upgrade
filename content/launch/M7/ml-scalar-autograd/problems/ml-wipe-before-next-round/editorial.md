## Problem

**Train four parameters on one row a round, where each one moves on its own days by everything saved on its page.**

```text
Input     Output
1         2.000000 0.000000 0.600000 1.300000
2 0.05    0.000000 -16.000000 0.000000 0.000000
2 0 0 1
1 0 2 1
1 3
2 2.2
```

b waits two rounds, so it moves once by -8 and -4 together: 0 + 0.05 * 12 = 0.6. w never has a day, so its page still says -16.

## Understand The Problem

- `every[i]` counts rounds from the first row, not from the last move.
- A wipe touches the slope only; the value of the parameter stays.
- The slopes that are left at the end are part of the answer.

> **Note:** Saving up several rounds before one step is how a large batch is trained on a small machine.

## Coming Up With The Solution

### Example 1: two rounds, one parameter

Let the loss be the square of w minus 3, with w = 1 and rate 0.1. The slope is -4, so w becomes 1.4. The next slope is -3.2. With a wiped page w goes to 1.72. Without a wipe the page says -7.2 and w jumps to 2.12.

**Why this example?** The first step is the same in both ways, so one round of testing never shows the fault.

### Brute force

Store all slopes of all rounds and add up the right piece on each day. With long waits the same rounds are read for four parameters, and the list keeps growing.

### Optimal

The four parameters are the only entries that live on, and `settle` already adds to them. So a page is the running sum since its last wipe. After settling, go through the parameters: on its day a parameter pays the whole page and only its page is cleared. All slopes of a round were found before the first move, so the order of the four does not matter.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Wiping all pages together. That is right when all move together, but here it throws away what the others were still saving.

**Settling adds, so whoever takes the step must also clear the page.**
