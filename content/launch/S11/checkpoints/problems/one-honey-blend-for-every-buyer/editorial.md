## Problem

**Choose one recipe with the same total `s` that has the smallest total difference from all the recipes.**

```text
Input    Output
3 3 10   12
6 2 2
5 4 1
2 2 6
```

The medians 5, 2 and 2 add up to 9. The one missing gram costs 1, giving 12.

## Understand The Problem

- The complaint splits into a separate sum for every kind.
- The only link between the kinds is that their grams add up to `s`.
- Each sum is convex: the farther from the median, the more each gram costs.

> **Note:** Without the total, the answer would be the median of each kind.

## Coming Up With The Solution

### Example 1: medians that fall short

Three buyers want all 9 grams of one kind each. Every median is 0, so 9 grams are missing. At 0 grams, one more gram of a kind changes its complaint by two more buyers who do not want it minus one who does, so it costs 1. All three kinds offer 9 grams at this price, and 9 are used. The complaint is 18 plus 9, which is 27.

**Why this example?** Here the medians are useless as a jar, and the whole total comes from the fixing step.

### Brute force

Try all recipes with sum `s`. With `s` up to 10^9 and many kinds this is hopeless.

### Optimal

Start with the median of every kind. If the sum is below `s`, we must add grams. In one kind, a gram between the values of rank `j` and `j+1` costs `2j + 2 − n`, because `j + 1` buyers get farther and the rest get closer. This price does not depend on the kind and grows with `j`. So handle one rank at a time: add up the room of all kinds at this rank, use as much as needed, and move to the next rank. If the sum is above `s`, do the same downward with price `n − 2j`.

## Writing The Solution

Read the input, call `bestBlend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-honey-blend-for-every-buye-run]]

The time complexity is O(n · k · log n) and the extra space is O(n · k).

Common mistake: giving the whole shortage to one kind. Each kind has only a few cheap grams.

**With convex costs and one shared total, buy the cheapest steps first.**
