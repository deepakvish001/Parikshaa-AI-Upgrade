## Problem

**Give a sum and a product a small function that adds the right share of their own slope to both parents.**

```text
Input       Output
1           -10.000000 10.000000
2 2         4.000000 5.000000
5 -2
0 0
mul 0 1 1
add 0 0 3
```

The product sends -2 and 5 back. The sum of the entry with itself sends 3 twice to the first entry, so it ends with 4 and the second with 5.

## Understand The Problem

- A slope is a rate: how much the final result moves for each unit this entry moves.
- `push` runs later than the operation, so it must read the slope of the result when it is called.
- Slopes that were there before stay in the sum.

> **Note:** The value of the result is never needed on the way back, only its slope and the parents' values.

## Coming Up With The Solution

### Example 1: two uses of one price

Take `x` = 4 and `y` = 10. The result `x * y` has slope 1 and sends 10 to `x` and 4 to `y`. A second result `x + x` has slope 2 and sends 2 and 2 to `x`. In the end `x` has 14 and `y` has 4.

**Why this example?** It shows both rules and an entry that receives from three places.

### Brute force

For each entry, search all results for places where it takes part. With 50 entries and 1,000 results that is 50,000 looks a case, and every new operation must be written into the same loop.

### Optimal

In a sum, one more unit in a parent is one more unit in the result, so the share is the slope itself. In a product, one more unit in `a` is `b` more in the result, so `a` gets the slope times `b`, and `b` gets it times `a`. Write this as a function inside the operation. It remembers `self`, `other` and `out`, and two separate `+=` lines handle `x * x` correctly.

## Writing The Solution

Make one `Entry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Working out both new slopes first and storing them afterwards. For `x * x` the second store throws the first share away.

**Each operation knows only its own small rule, and it always adds.**
