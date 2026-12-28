## Problem

**Apply four rules in order to the smoothed losses of a run, and name its state and the step.**

```text
Input               Output
2                   overfits 4
6 2 3 10 1 5        flat 5
90 70 50 40 30 20
95 75 60 58 70 90
6 1 3 10 2 10
80 60 50 50 49 49
82 63 55 54 54 54
```

In case 1 the best validation window ends at step 4. Later it rises by more than a third while the training sum keeps falling, so the answer is `overfits 4`.

## Understand The Problem

- The order matters. A run that exploded is `diverged`, even if its validation also rose earlier.
- Sums are enough: dividing both sides by `w` changes no comparison, and whole numbers have no rounding.
- A `-1` counts from the very first step, but a window exists only from step `w`.

> **Note:** Real tools use the same signs with softer marks. The numbers `blow`, `gap` and `gain` are choices, not laws.

## Coming Up With The Solution

### Example 1: a run that wakes up

Take w = 1, p = 1, gain 10 and training losses 50, 49, 30, 29, 29. The gains are 1 of 50, 19 of 49, 1 of 30 and 0 of 29. Steps 2, 4 and 5 are stuck, step 3 is not. The unbroken row that ends at 5 starts at 4, so the answer is `flat 4`.

**Why this example?** Step 2 is stuck too, but the run learned again after it.

### Brute force

Add up every window from the start and compare it with all windows before it. With 50,000 steps that is over a billion additions.

### Optimal

One cumulative sum gives each window as a difference of two entries. The running minimum of $T$ settles the first rule for all steps at once. Cut the log at the first `-1` before that, so the mark never enters a sum. The first smallest $V$ settles the second rule. For the third, find the last step that is not stuck and go one further.

## Writing The Solution

Read the input, call `name_the_fault`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Calling it overfitting because validation rose. If training rose as well, the model did not memorise anything.

**Smooth first, then ask the rules in their order.**
