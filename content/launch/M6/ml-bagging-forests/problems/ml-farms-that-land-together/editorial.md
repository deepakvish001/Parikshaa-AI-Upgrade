## Problem

**Fill each missing reading with the mean of the known ones, weighted by how often the farms share a leaf.**

```text
Input    Output
1        25.00000000
4 3 2    3.00000000
1 5 2
1 5 3
1 6 2
2 6 3
nan 1
10 2
40 nan
90 8
```

Farm 0 is close to farms 1 and 2 in the same measure and never meets farm 3, so its fill is half way between 10 and 40, untouched by the 90.

## Understand The Problem

- Farms with a gap in the same column give neither a reading nor a weight.
- The number of trees cancels, so counts of shared leaves are enough.
- Leaf numbers are compared inside one tree only.

> **Note:** Closeness comes from the target the forest was trained on: two farms are close when they matter in the same way for the yield, even if their columns look different.

## Coming Up With The Solution

### Example 1: three farms, two trees

Farm A has a gap, B has 10 and C has 40. In tree 1 all three share a leaf; in tree 2 only A and B do. Tree 1 gives A the total 50 and the count 2, tree 2 gives 10 and 1. So the fill is 60/3 = 20. By pairs: B has weight 2 and C weight 1, (20 + 40)/3 = 20.

**Why this example?** The mean of the two leaf means would be (25 + 10)/2 = 17.5, a different and wrong number.

### Brute force

Compare the leaves of every pair of farms. With 20000 farms and 10 trees that is 4 billion comparisons, and the table of all pairs alone needs 3.2 GB.

### Optimal

The top of the fraction is a sum over known farms of a sum over trees. Take the trees outside. For one tree, the inner sum is the total of the known readings in farm `i`'s leaf, the same for everyone there. So give each leaf a place number, add up readings and counts by leaf with a grouped sum, and send the totals back to the farms. After all trees divide top by bottom, and where the bottom is 0 use the plain mean.

## Writing The Solution

Read the input, call `fill_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B · (n log n + n · d)) and the extra space is O(n · d).

Common mistake: Dividing inside each tree. A leaf with one known farm would then weigh as much as a leaf with fifty.

**When a weight is itself a sum, swap the sums before you build the table.**
