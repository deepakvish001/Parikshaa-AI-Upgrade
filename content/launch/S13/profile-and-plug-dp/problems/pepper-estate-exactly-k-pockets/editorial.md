## Problem

**Find the most profitable connected estate that closes in exactly `k` pockets.**

```text
Input    Output
3 3 1    16
5 2 -4
1 -9 3
2 6 1
```

Only the middle can be a pocket, and for this all eight plots around it must be bought. Their sum is 16.

## Understand The Problem

- Bought plots connect only by sides. The other plots also touch at corners.
- A group that reaches the edge of the field is not a pocket.
- The estate needs at least one plot, so the answer can be negative.

> **Note:** These two kinds of touching fit together: a ring of bought plots linked by sides cannot be passed at a corner.

## Coming Up With The Solution

### Example 1: a 3 by 3 field, first full, then with a gap

Buy all nine plots of a 3 by 3 field. Four times the new plot has an upper and a left neighbour of the same group, but each time the diagonal plot is bought too: 0 pockets. Leave the middle out. Now it happens only at the last plot, and its diagonal, the middle, is not bought: 1 pocket.

**Why this example?** It shows why the diagonal decides.

### Brute force

Try all sets of plots. There are `2^140` of them.

### Optimal

Go plot by plot. Keep the groups of the last `c` plots, the plot on the diagonal, and for every number of pockets the best profit. If a plot is not bought, the group above it must still have another plot on the border. If it is bought, it joins the groups above and to the left. If they were one group already and the diagonal plot is not bought, a new pocket is born. When only one group is on the border, the estate may end here.

## Writing The Solution

Read the input, call `bestPurchase`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pepper-estate-exactly-k-pocket-run]]

The time complexity is O(r · c · S · k), S ≤ 700 border states and the extra space is O(S · k).

Common mistake: counting every closed ring. A full 2 by 2 block is also a closed ring, but it has nothing inside.

**Holes are born at one local moment, so count them there.**
