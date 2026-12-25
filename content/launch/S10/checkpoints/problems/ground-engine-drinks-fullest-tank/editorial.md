## Problem

**Find the tank that gives the k-th litre and what it then holds.**

```text
Input   Output
3 4     1 6
9 7 8
```

The fourth litre is the first one of the layer that lowers tanks from 7 to 6, so tank 1 gives it.

## Understand The Problem

- The fullest tank is chosen again before every litre.
- Ties are broken by the smallest number.
- k can be 10^14, so litres cannot be taken one by one.

> **Note:** The fuel leaves in layers from the top: no tank goes below h - 1 while some tank is still above h.

## Coming Up With The Solution

### Example 1: a tall tank first

Take 6, 4, 4 and k = 4. Tank 1 gives two litres and reaches 4. Now all hold 4, so tank 1 gives the third and tank 2 the fourth. The answer is tank 2 with 3 left.

**Why this example?** It shows the move from single tanks to a whole layer.

### Brute force

Take k litres one at a time. With 10^14 litres this never ends.

### Optimal

The litres above height h number sum max(0, a[i] - h). Binary search the lowest h where this is below k. The k-th litre is then in the layer from h to h - 1, which the tanks with a[i] ≥ h give in number order. Take the r-th of them, where r = k minus the litres above h.

## Writing The Solution

Read the input, call `kthLitre`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ground-engine-drinks-fullest-t-run]]

The time complexity is O(n log A), A is the largest tank and the extra space is O(n).

Common mistake: ordering the tanks of the last layer by their first size. All of them hold h then, so only the number counts.

**When the largest is always taken, think in horizontal layers.**
