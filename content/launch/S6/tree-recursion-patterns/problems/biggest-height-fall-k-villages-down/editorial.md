## Problem

**Find the largest height drop between a village and one at least k paths below it.**

```text
Input               Output
6                   30
50 90 40 70 30 20
2
```

With k = 2 only the top can be the upper village here. The lowest village two paths down is 20, so the answer is 30.

## Understand The Problem

- The upper village must be on the way from the top to the lower one.
- A bigger gap than k is fine.
- A rise gives nothing, so the answer is never below 0.

> **Note:** Two villages in different branches do not form a pair.

## Coming Up With The Solution

### Example 1: a high village well above

Take `80 20 -1 60 -1 30` with k = 2. The way is 80, 20, 60, 30. For 60 the allowed upper is 80, giving 20. For 30 the allowed uppers are 80 and 20, giving 50.

**Why this example?** The best upper village is not the one exactly k paths above.

### Brute force

Walk up from every village and compare with each village far enough above. Correct, but a line of 10000 villages costs about 50 million steps.

### Optimal

For a lower village at depth d, the allowed uppers are depths 0 to d - k of its own way. Only their highest height matters. Keep a stack where entry i is the highest height from the top to depth i. Push on entering a village, pop on leaving, and read entry d - k. Each village does constant work.

## Writing The Solution

Read the input, call `biggestFall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:biggest-height-fall-k-villages-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: taking the highest height on the whole way, including villages closer than k.

**Carry a prefix maximum down the tree and look back k places.**
