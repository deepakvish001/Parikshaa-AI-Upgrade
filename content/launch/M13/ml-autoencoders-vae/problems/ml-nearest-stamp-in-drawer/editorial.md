## Problem

**Replace each code by its nearest stamp and work out the losses, the use of the drawer and both gradients.**

```text
Input        Output
1            0 1
2 3 1 0.50   1.00000000 0.50000000 2.00000000
1.000        0.60000000
3.000        0.30000000
0.000        -1.00000000
2.000        -1.00000000
9.000        0.00000000
0.100
-0.200
```

The code 1 lies in the middle between the stamps with the values 0 and 2, so the lower number wins. Both codes are 1 away from their stamps, so the drawer loss is 1 and the loyalty loss is 0.5.

## Understand The Problem

- A bar stops the gradient, so equal squares still move different things.
- `G` already holds the decoder's gradient; it is not divided by `n` again.
- The busy count is 1 when one stamp does all the work and `m` when all are used equally.

> **Note:** If the busy count falls towards 1 during training, most of the drawer is dead weight. This is the collapse people watch for.

## Coming Up With The Solution

### Example 1: three codes, one favourite

Codes 0, 1 and 5, stamps 2 and 4. Codes 0 and 1 choose stamp 2, code 5 chooses stamp 4. The squared distances are 4, 1 and 1, so the drawer loss is 2. Stamp 2 gets 2 x (2 + 1) / 3 = 2 as its gradient.

**Why this example?** One stamp serves two codes, so its gradient must be a sum.

### Brute force

Compare all pairs in a loop. With 5,000 codes and 1,000 stamps of 4 numbers that is 20 million differences, a lot of slow steps in plain Python.

### Optimal

Open the square: |z|^2 - 2 z.e + |e|^2. The first part is the same for every stamp, so drop it. The middle part for all pairs is one matrix product, and the first smallest value of each row is the answer. Then keep only the gaps z - q. Their squares give both losses, the gaps give the codes' gradient, and an adding scatter sends their negatives to the stamps.

## Writing The Solution

Read the input, call `use_drawer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m k) and the extra space is O(n m).

Common mistake: Writing `grad[s] += ...` with repeated numbers in `s`. NumPy keeps only one of the additions, without any error.

**Choosing has no slope, so say clearly who is moved by which term.**
