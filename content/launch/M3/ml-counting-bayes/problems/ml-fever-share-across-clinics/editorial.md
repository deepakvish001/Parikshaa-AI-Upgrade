## Problem

**From the size and the fever rate of each clinic, find the fever rate of the whole district and the part of the fevers each clinic holds.**

```text
Input                  Output
1                      0.166667
3                      0.400000 0.400000 0.200000
200 50 50
0.1000 0.4000 0.2000
```

The clinics have 20, 20 and 10 fever patients among 300 people, so the rate is 50/300 and the shares are 0.4, 0.4 and 0.2.

## Understand The Problem

- `patients` holds counts, so divide by their sum when you need parts of 1.
- The shares add up to 1, except in a week without any fever, when all are 0.
- A high rate alone does not give a high share; the size counts as much.

> **Note:** Going from group rates to one rate is called total probability. Asking "which group did this case come from" turns the same numbers round.

## Coming Up With The Solution

### Example 1: a town and a village clinic

The town clinic has 400 patients with rate 0.05: 20 fevers. The village clinic has 100 with rate 0.3: 30 fevers. The overall rate is 50/500 = 0.1. The village holds 30/50 = 0.6 of the fevers.

**Why this example?** The plain average of the rates is 0.175, far from 0.1, so the weights clearly matter.

### Brute force

Add the people and the fever patients clinic by clinic, then divide. Two short loops are enough.

### Optimal

The same idea on whole arrays: `patients * rates` is the vector of fever patients. Its sum over `patients.sum()` is the overall rate, and the vector over its own sum is the shares. Check the sum first: when it is 0, return zeros.

## Writing The Solution

Read the input, call `fever_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Averaging the rates as if all clinics were equally big. It is right only when they are.

**Turn rates into numbers of people, add people, and divide at the end.**
