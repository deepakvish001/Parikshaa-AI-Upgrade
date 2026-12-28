## Problem

**Choose the score line that makes missed fraud and wrongly stopped transfers cost the least together.**

```text
Input                         Output
2                             0.400000 10.000000
4 100 10                      2.000000 5.000000
0.9000 0.4000 0.7000 0.2000
1 1 0 0
2 5 50
0.8000 0.3000
0 1
```

At 0.4 both frauds are stopped and only one honest transfer with them, so the cost is 10; stopping nothing would cost 200.

## Understand The Problem

- A transfer is stopped when its score is equal to the line too.
- The line `2.0` is above every score: it stops nothing.
- With equal costs the largest line wins, so fewer people are stopped.

> **Note:** Accuracy is the wrong goal here. With one fraud in a thousand transfers, stopping nothing is right 99.9 percent of the time and loses the most money.

## Coming Up With The Solution

### Example 1: a small shop's evening

Scores 0.9 (honest), 0.6 (fraud), 0.5 (honest), miss 30, noise 20. Stopping nothing costs 30. Line 0.9 adds 20: 50. Line 0.6 takes 30 off: 20. Line 0.5 adds 20: 40. The answer is 0.6 with cost 20.

**Why this example?** It shows the cost going up first and down later, so stopping at the first rise would be wrong.

### Brute force

For each score, count the missed frauds and the wrong stops again. With 50,000 scores that is 2.5 billion steps, far too slow.

### Optimal

When the line comes down past one transfer, only that transfer changes sides. A fraud takes `miss` off the cost and an honest transfer adds `noise`. Sort by falling score, start from the cost of stopping nothing and add up the changes. Equal scores change sides together, so keep only the last sum of each group. The first smallest value is the largest line.

## Writing The Solution

Read the input, call `cheapest_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Reading the sum in the middle of a group of equal scores. No line can stop one of them and not the other.

**Sort once, then let every line pay only for what it changes.**
