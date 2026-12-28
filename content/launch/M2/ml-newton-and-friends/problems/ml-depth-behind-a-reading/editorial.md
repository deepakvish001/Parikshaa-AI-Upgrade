## Problem

**Find the depth behind every reading by following tangents, and fall back to the middle of a shrinking interval when a tangent cannot be trusted.**

```text
Input         Output
1             1.500000000 2.500000000
2 2 1 0 4 1   0 1
0 0 1
2 9
```

The tangent at 1 leads to 1.5 for the reading 2. For the reading 9 it leads to 5, outside 1 to 4, so that search takes the middle 2.5.

## Understand The Problem

- Each reading has its own ends, its own depth and its own count.
- The interval gets smaller before the tangent is judged.
- A finished search stays where it is, and adds no halvings.

> **Note:** Near the answer the tangent roughly doubles the number of correct digits in each step, while halving wins only one digit in about three steps.

## Coming Up With The Solution

### Example 1: one falling curve

Take p(x) = 9 - x squared on 0 to 4, start 1, reading 0. The miss is 8 at depth 1 and 9 at the lower end, so 1 is the new lower end. The slope is -2 and the tangent leads to 5, outside. The middle of 1 and 4 is 2.5, one halving. There the miss is 2.75, the slope is -5 and the tangent leads to 3.05.

**Why this example?** It shows a falling curve, a halving and then a good tangent.

### Brute force

One search after another in a Python loop. Most searches end after five to ten steps, so 30,000 readings are fine, but a million readings would take many seconds.

### Optimal

Hold ends, depths and halvings in arrays. In each step compute all misses, move one end in every live search with `np.where`, compute all tangent depths, and choose between tangent and middle with a true/false array. The answer stays between the ends, because the misses there always have opposite signs.

## Writing The Solution

Read the input, call `depths_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · steps · m) and the extra space is O(n).

Common mistake: Taking a negative miss as "go deeper". That holds only for a rising curve; compare with the sign at the lower end.

**Let the tangent run, but only inside the fence.**
