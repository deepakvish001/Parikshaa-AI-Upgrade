## Problem

**Order the panels so that the sum of the shorter heights at the joints is exactly S.**

```text
Input   Output
1       5 1 4 3 2
5 7
```

In 5 1 4 3 2 panel 1 pays two joints, panels 3 and 2 one each, and 5 and 4 none: 2 + 3 + 2 = 7.

## Understand The Problem

- Only the order matters, and every joint costs its shorter side.
- One row has exactly `n−1` joints.
- `S` may be larger than 32 bits.

> **Note:** Think of which panel pays each joint, not of which panels stand together.

## Coming Up With The Solution

### Example 1: six panels

Take n = 6 and S = 10. The largest total is 15, so 5 must be saved. First pair: panel 1 pays two joints and panel 5 none, saving 4. One more unit is left: panel 2 pays two and panel 3 none. Now build from tall to short: 6 starts a chain, 5 starts another, 4 extends the last, 3 starts a third. Panel 2 joins the last two chains, and panel 1 joins what is left. The row 6 1 5 4 2 3 has strips 1+1+4+2+2 = 10.

**Why this example?** It needs one full pair and one shortened pair, the two cases of the loop.

### Brute force

Try all n! orders.

### Optimal

Give each joint to its shorter panel: a panel owns 0, 1 or 2. Among the k tallest panels there are at most k−1 joints, and that is the only limit if we add panels from tall to short: a panel owning 0 starts a chain, 1 extends a chain, 2 joins two chains. The largest total n(n−1)/2 has every panel except the tallest owning one. Moving a strip from panel u to a shorter panel w saves u−w. The most is saved by giving the h = (n−1)/2 shortest panels two strips and the h tallest below n none. For any smaller saving D take pairs w = 1, 2, ... saving n−2w each, and for the last one choose u = w + D. So every total in between exists.

## Writing The Solution

Read the input, call `jointStrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:joint-strips-exact-total-lengt-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: moving only one strip, or thinking that only some totals are reachable.

**Count how often each value is the minimum, bound it, then build the row from large to small.**
