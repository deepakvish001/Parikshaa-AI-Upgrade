## Problem

**For each card, multiply the marks by their weights, add them up and add the bias.**

```text
Input             Output
2                 14.500000 9.500000
2 3 1.50          1.000000
2.00 0.50 -1.00
7 4 3
5 8 6
1 2 -1.00
0.25 3.00
8 0
```

The marks 7, 4, 3 with weights 2, 0.5, −1 give 14, 2 and −3. Their sum is 13, and the bias 1.5 makes it 14.5.

## Understand The Problem

- `X` has one row for a card, and all rows share the same weights.
- The bias belongs to the card, not to a mark: it is added once.
- The answer has one number for each row, so its shape is `(n,)`.

> **Note:** The bias lets the total be different from zero even when every mark is zero. Without it, a card of zeros could only ever get 0.

## Coming Up With The Solution

### Example 1: a sweet taster's card

Marks 3 and 10, weights 2 and −0.5, bias 4. The products are 6 and −5, the sum is 1, and with the bias the total is 5.

**Why this example?** It has a negative weight, so you see one mark pushing the total down while the other lifts it.

### Brute force

Use one loop over the cards and one over the marks. That is `n · d` multiplications, 60,000 at most, and it is already correct.

### Optimal

The same multiplications can be written as one product. `X @ w` takes every row of `X`, multiplies it with `w` and adds along the row. The result has shape `(n,)`, and `+ b` then touches each total once. NumPy runs these loops in fast compiled code.

## Writing The Solution

Read the input, call `card_totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n).

Common mistake: Writing `(X * w + b).sum(axis=1)`. The bias is then added to every product, so a card with 3 marks gets it 3 times.

**Multiply, add along the row, then add the bias once.**
