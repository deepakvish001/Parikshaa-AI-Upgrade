## Problem

**Give every alarm rule its precision, its recall and its F1.**

```text
Input         Output
1             0.666667 0.666667 0.666667
2 6           0.600000 1.000000 0.750000
1 0 1 0 1 0
1 1 1 0 0 0
1 1 1 1 1 0
```

Rule 1 rings 3 times and 2 are real, out of 3 frauds, so all three scores are 2/3. Rule 2 rings 5 times and catches all 3, which gives 0.6, 1 and 0.75.

## Understand The Problem

- Precision divides by the rings, so false alarms pull it down.
- Recall divides by the frauds, so missed frauds pull it down.
- All rules share the same `truth`, so the number of frauds is the same for all of them.

> **Note:** A rule that rings for every payment has recall 1. A rule that rings once, on a sure fraud, has precision 1. Neither is a good alarm, and F1 shows it.

## Coming Up With The Solution

### Example 1: a night-time rule

There are 8 frauds. The rule rings 5 times and catches 2. Precision is 2/5, which is 0.4. Recall is 2/8, which is 0.25. The top of F1 is 2 times 0.4 times 0.25, which is 0.2, and the bottom is 0.65, so F1 is about 0.308.

**Why this example?** The bottom number 0.65 is below 1, and that is where a careless guard against 0 goes wrong.

### Brute force

Loop over the rules and inside over the payments. With 200,000 values it works, but every value costs a slow Python step.

### Optimal

Multiply the table by `truth`: NumPy lines the truth up with every row. Add along `axis=1` to get one count for each rule. Then divide only where the bottom number is above 0 and leave 0 in the other places. Do the same for F1.

## Writing The Solution

Read the input, call `alarm_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r n) and the extra space is O(r n).

Common mistake: Using `np.maximum(bottom, 1)` everywhere. It is fine for counts, but the bottom of F1 is a sum of two shares and can be 0.3.

**Precision looks at the rings, recall looks at the frauds, and F1 needs both.**
