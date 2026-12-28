## Problem

**Repair a program that should average the weights over all shown mangoes, not only over those that were guessed wrong.**

```text
Input   Output
2       0.333333333 2.333333333
3 1 1   0.500000000 0.500000000
3 1
1 -1
4 1
2 1 1
1 1
1 -1
```

The weight is 3, 2, 2 over three steps, so the average is 7 / 3. The broken program averages 3 and 2 and gives 2.5.

## Understand The Problem

- The average has one term for each shown mango, also after a right guess.
- The weights after the change count, not those before it.
- A quiet pass still adds `n` terms.

> **Note:** Weights that stay for a long time have proved themselves on many mangoes. The average gives them more say, and this is why the averaged rule is usually better on new mangoes than the last one.

## Coming Up With The Solution

### Example 1: four steps

Suppose the change +5 comes at step 1 and -2 at step 3, out of 4 steps. The weights are 5, 5, 3, 3 with average 4. Lazy: the last weight is 3; the changes had 0 and 2 mangoes before them, so the sum is 0 - 4 = -4, and 3 + 4 / 4 = 4.

**Why this example?** It has right guesses in the middle and at the end, where the count goes wrong.

### Brute force

Add all `d` weights to a total after every mango. It is right and easy, but each step writes `d` numbers even when nothing changed.

### Optimal

Compare the lazy formula with the definition. A change with `step` mangoes before it is missing from `step` of the `T` terms. So the average is the last weight minus the sum of `step` times change, over `T`. This needs `step` to count every shown mango. In the starter the line `step += 1` stands inside the `if`, so it counts mistakes. Move it out by one level.

## Writing The Solution

Read the input, call `average_rule`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d · passes) and the extra space is O(d).

Common mistake: Repairing only the division at the end. The products inside the loop use the same wrong count.

**In an average over time, quiet steps count as much as loud ones.**
