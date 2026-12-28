## Problem

**Decide from paired results whether the new version harms any slice, and if not, whether it is really better.**

```text
Input                 Output
1                     0.023437500 0.687500000 0.250000000
3 10 0.05             0.980468750 stop
1 1 1 1 1 1 1 0 0 1
0 0 0 0 0 0 0 1 1 1
1 1 1 1 1 1 1 0 0 0
0 0 0 0 0 1 1 1 1 1
0 0 1 1 1 0 0 0 0 1
```

Seven questions of slice 0 broke and none was fixed. Even after the factor 3 its value is 0.023438, below 0.05, so the version stops.

## Understand The Problem

- Questions with the same result in both versions carry no news.
- A slice that is empty still counts in `s`.
- `wait` is not `ship`: no proof of harm is no proof of gain.

> **Note:** Two total scores hide this. A version can fix ten questions about airports and break six about refunds, and look better.

## Coming Up With The Solution

### Example 1: three small values

The p values are 0.03, 0.01 and 0.02. In order: 0.01 times 3 is 0.03, 0.02 times 2 is 0.04, and 0.03 times 1 is 0.03, lifted to 0.04. Back in the old order: 0.04, 0.03, 0.04.

**Why this example?** It shows the lift and the way back to the old order.

### Brute force

Exact whole numbers with thousands of digits are right, but one slice of 30,000 questions already needs thousands of such sums.

### Optimal

One product of `tags` with the broken row and one with the fixed row give all counts. The log of each chance is a sum of log factorials minus $n \log 2$; take the exponent only at the end and add the tail. Sort, multiply by `s`, `s - 1`, and so on, take the running maximum, cap at 1 and write the values back through the order.

## Writing The Solution

Read the input, call `release_gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s q) and the extra space is O(s q).

Common mistake: Computing one half to the power of n first. After about 1,075 throws it is 0 in a float, every p is 0, and good versions are stopped.

**Count only what changed, and make every slice pay for the number of slices asked.**
