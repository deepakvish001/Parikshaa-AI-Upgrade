## Problem

**Find the acts that are inside every pick whose length is exactly `t`.**

```text
Input     Output
4 12      1
5 4 3 7   1
```

With `t = 12` and acts of 5, 4, 3 and 7 minutes, the picks are 5+4+3 and 5+7. Act 1 is in both, and no other act is.

## Understand The Problem

- A sure act is one that no valid pick can leave out.
- If there is no pick at all, the answer is `-1`, not 0.
- Equal lengths do not make two acts the same.

> **Note:** Turn the question around: can `t` still be made if act `i` is removed?

## Coming Up With The Solution

### Example 1: one act that everyone needs

Take acts 6, 2, 3 and 1 with `t = 9`. The picks are 6+2+1 and 6+3. Without act 1 the other acts give only 0 to 6, so act 1 is sure. Without act 2 we still have 6+3, so act 2 is not sure.

**Why this example?** One act is in every pick while the others can be swapped, which is the whole idea.

### Brute force

List every pick and keep the common acts. With 200 acts there are 2^200 picks to look at.

### Optimal

Act `i` is sure when `t` cannot be made from the other acts. Those others are the acts before `i` and the acts after `i`. So build the reachable totals of every prefix once. Then walk from the last act to the first, keeping the totals of the suffix. For act `i`, look for some `a` with `a` in the prefix before it and `t - a` in the suffix. If none exists, the act is sure. Then add the act to the suffix. This costs about `n × t` steps in all.

## Writing The Solution

Read the input, call `sureActs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cultural-night-acts-sure-to-pl-run]]

The time complexity is O(n · t) and the extra space is O(n · t).

Common mistake: building just one pick and calling all of its acts sure.

**To remove one item from a knapsack, join what comes before it with what comes after it.**
