## Problem

**Give eleven ops their pushes, so that one walk back over the tape fills the slope of every leaf.**

```text
Input            Output
1                27.000000
5                9.000000 9.000000
leaf 2 2 1 1 2   3.000000 3.000000
leaf 1 2 3 4
mul 0 1
add 2 0
sum 3 all 0
```

Line 0 is used by the product and by the sum of line 3. The two paths bring 7 and 2, and they add to 9.

## Understand The Problem

- `extra` holds what the op needs besides sheets: an axis, a shape or rows.
- A sheet that stands twice in a step gets both slopes.
- The last sheet can be an array; then every number starts with slope 1.

> **Note:** The order of the walk is given, and it matters: a sheet may push only after all its children have pushed.

## Coming Up With The Solution

### Example 1: one weight, two batch entries

The batch holds the rows 1, 2 and 3, 1, and the weight is the column 2, 5. The products are 12 and 11, their sum 23. Going back, the first entry gives the weight 1, 2 and the second 3, 1. Shrunk over the batch that is 4, 3. Each row of the batch gets 2, 5.

**Why this example?** The weight has no batch axis, so its slope arrives with one axis too many.

### Brute force

Send value and rate forward for one leaf number at a time. It needs no push, but plays the tape once for each leaf number; with 55,000 of them that is hopeless.

### Optimal

One push for each op. For `add`, `mul` and `matmul` write the slope for the stretched shape and `shrink` it. For `sum` and `max` reshape the slope to the kept form and let it broadcast, for `max` times the winners' shares. `reshape` goes back to the old shape, `turn` uses the inverse order, `argsort` of the axes. `pick` adds at the rows without buffering, and `glue` splits at the joints.

## Writing The Solution

Read the input, call `do_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(work of the way out) and the extra space is O(numbers of the tape).

Common mistake: Using `.T` on a batched array. It reverses all axes, not only the last two.

**Many small pushes, each right in shape and each adding, make a whole engine.**
