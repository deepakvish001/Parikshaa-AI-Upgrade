## Problem

**Count the stretches that can be emptied by removing neighbouring cycles of different colours.**

```text
Input         Output
6             7
1 1 2 1 3 2
```

Of the 9 even stretches only two have a colour in more than half of them, both colour 1, so 7 remain.

## Understand The Problem

- Odd stretches can never be sold out.
- A colour with more than half of the cycles cannot be paired off.
- Without such a colour and with even length, some pair can always be removed without creating one.

> **Note:** In an even stretch with no majority, if one colour is exactly half, remove it with a neighbour; otherwise remove any unlike pair.

## Coming Up With The Solution

### Example 1: a heavy colour in the middle

Take colours 2 1 1 3. The even stretches are three of length 2 and one of length 4. Only the pair 1 1 is bad, because in all four cycles colour 1 is exactly half. So 3 are sellable.

**Why this example?** It shows the difference between exactly half, which is fine, and more than half.

### Brute force

Grow a stretch from every start and keep colour counts. That is about 5 * 10^9 steps for `n = 10^5`.

### Optimal

Subtract the even majority stretches from `(n/2) * ((n+1)/2)`. Fix the colour: with +1 for it and -1 for others, a stretch is bad when the balance rises, and its length is even when the two balances have the same parity. A colour with `w` copies close together can only be a majority within `w` places of them, so merge copies into blocks whose total length is a few times `w`. Inside a block the balance moves by one, so the count of smaller earlier balances of the same parity can be updated in one step.

## Writing The Solution

Read the input, call `countSellable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stretches-sold-as-mixed-pairs-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: scanning the whole row once for every colour, which is quadratic with many colours.

**A majority can only live close to its own copies, so all colours together cost O(n).**
