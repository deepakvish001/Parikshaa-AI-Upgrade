## Problem

**Find the smallest positive weight that no placing of the iron weights can balance.**

```text
Input       Output
4           5
1 3 10 30
```

With the weights 1, 3, 10 and 30, we get 1, 2, 3 and 4 from the small two. The next values that appear start at 6, so 5 is the first one missing.

## Understand The Problem

- Goods always sit on the left pan.
- A weight on the left counts as minus, on the right as plus, in the box as zero.
- You need the first gap, not the largest weight.

> **Note:** Every weight is at most 100, so all sums stay at most 10^4.

## Coming Up With The Solution

### Example 1: two weights

Take weights 2 and 5. After 2, the differences are 0 and 2. After 5, from 0 we get 0 and 5, and from 2 we get 2, 7 and 3. The values are 0, 2, 3, 5 and 7. The number 1 is missing, so the answer is 1.

**Why this example?** It shows that a difference such as 5 - 2 = 3 comes from putting a weight beside the goods.

### Brute force

Try 3 places for each weight. With 100 weights this is 3^100 choices.

### Optimal

Only the value right minus left matters. Swapping the pans turns `d` into `-d`, so keep only values 0 or more. From a reachable `d`, the next weight `x` can give `d` (in the box), `d + x`, or `|d - x|`. Build a new table from the old one, so that the same weight is used once. After all weights, walk from 1 upward and stop at the first missing value.

## Writing The Solution

Read the input, call `firstMissing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:old-balance-scale-first-missin-run]]

The time complexity is O(n · S), S is the sum of the weights and the extra space is O(S).

Common mistake: using only the right pan, which loses many small weights.

**Three choices per item still fit in a reachability table over sums.**
