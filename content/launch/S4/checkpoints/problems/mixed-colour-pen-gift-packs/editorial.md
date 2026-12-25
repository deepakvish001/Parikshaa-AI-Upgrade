## Problem

**Make as many packs of `k` pens with different colours as possible.**

```text
Input      Output
4 3        8
17 5 8 4
```

With stocks 17, 5, 8 and 4 and `k` = 3, 8 packs work and 9 do not. The colour with 17 pens can give only one pen to each pack.

## Understand The Problem

- A pack never has two pens of one colour.
- Pens may be left over.
- If there are fewer than `k` colours, the answer is 0.

> **Note:** The total number of pens divided by `k` is only an upper limit.

## Coming Up With The Solution

### Example 1: one colour that is far too large

Take `k` = 2 and stocks 20, 3, 2. For 5 packs the usable pens are 5 + 3 + 2 = 10, and 10 are needed, so it works. For 6 packs they are 6 + 3 + 2 = 11, and 12 are needed. The answer is 5, although 25 pens could fill 12 packs by number alone.

**Why this example?** It shows why a big stock must be cut down to the number of packs.

### Brute force

Try 1, 2, 3, ... packs and check each. The answer can be near `5 · 10^13`, so this is hopeless.

### Optimal

For `p` packs, a colour can be used at most `p` times. So it offers `min(stock, p)` pens. These pens fill `p` packs exactly when their sum is at least `p · k`: place them colour after colour, going round the packs, and no pack gets the same colour twice. If `p` works, every smaller number works, so binary search on `p` between 0 and `total / k`. Use 64-bit sums.

## Writing The Solution

Read the input, call `mostPacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mixed-colour-pen-gift-packs-run]]

The time complexity is O(n log(total / k)) and the extra space is O(1).

Common mistake: answering `total / k`, which lets one pack take two pens of the same colour.

**Ask "can I make p?" and cap each type at p.**
