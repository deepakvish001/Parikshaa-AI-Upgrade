## Problem

**How can a sale refuse wrong values and treat `Bat` and `bat` as one item?**

```text
Input         Output
4             ok 1000 1
1 Bat 2 500   ok 2000 1
1 bat 2 500   bad qty
2 1 0         Sale[item=bat, qty=2, price=500]
3 1
```

The first two lines make equal records after lowercasing, so the set holds one sale while the total counts both. The copy with quantity 0 goes through the same checks and is refused.

## Understand The Problem

- Every way of making a `Sale` runs the constructor, so `withQty` is checked too.
- The order of the checks decides the message.

> **Note:** the total can reach far beyond the range of `int`.

## Coming Up With The Solution

### Example 1: two spellings

Make `Glove` with 3 pieces at 40: the constructor finds only letters and good numbers, turns the item into `glove`, and stores it. Its amount is 120. Make `GLOVE`, 3, 40: the same record comes out, so the total is 240 and the distinct count stays 1.

**Why this example?** the tidy step is what makes equality work.

### Brute force

Keep every sale in a list and, for each new one, search the list to see if it is there. Right, but slow for tens of thousands of sales.

### Optimal

Write `Sale { ... }` with no parameter list. Throw in the stated order, then assign the lowercased item to the parameter. `withQty` simply calls `new Sale`. The `Till` adds `amount()` to a `long` and puts the sale in a `HashSet`, which uses the record's own `equals` and `hashCode`.

## Writing The Solution

Make one `Sale`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: keeping the total in an `int`; a few dozen large sales pass two billion and the number turns negative.

**Check in the constructor once, and no wrong object can ever exist.**
