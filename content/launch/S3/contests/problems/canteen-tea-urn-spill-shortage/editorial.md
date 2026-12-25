## Problem

**Find the total spilled cups and the total missed cups.**

```text
Input      Output
4 10 4     9 2
8 0 5 12
3 9 0 4
```

The urn starts with 4 cups. The first pour gives 12, so 2 spill. Then the rounds go on and the totals become 9 and 2.

## Understand The Problem

- The pour comes before the request in every round.
- A missed cup is not asked for again.
- The totals can reach about `3·10^13`.

> **Note:** The level of the urn is always between 0 and `c` at the end of a step.

## Coming Up With The Solution

### Example 1: a pour and a request of the same size

Take `c` = 5 with 5 cups inside. The cook pours 4, so 4 spill and 5 stay. Students ask for 4, so 1 stays. Nothing is missed, although pour and request are equal.

**Why this example?** It shows that the net change of zero hides a spill of 4 cups.

### Brute force

Do what the story says, one round after another. That is already fast enough.

### Optimal

Keep `level`. Add the pour; if it passes `c`, add the extra to the spilled total and set it to `c`. Subtract the request; if it goes below 0, add the shortfall to the missed total and set it to 0.

## Writing The Solution

Read the input, call `urnReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-tea-urn-spill-shortage-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: joining the pour and the request into one number, or keeping the totals in 32-bit integers.

**Do the steps in the order the story gives them.**
