## Problem

**How can one list hold three kinds of dishes and get the right price from each?**

```text
Input   Output
3       76
T 2     36
C 4     90
S 4     total 202
```

The first order is a thali, so `60 + 8 * 2` is 76. Four cups have one free, so three are paid: 36. Four sweets are 100 and lose 10, giving 90. The sum is 202.

## Understand The Problem

- All orders sit in one vector of base pointers.
- The program never asks which kind an order is when it wants the cost.

> **Note:** the discount is taken off once, however many pieces there are.

## Coming Up With The Solution

### Example 1: a second counter

Take `C 7` and `T 1`. For the chai, `7 / 3` is 2 free cups, so five are paid: 60. For the thali, `60 + 8` is 68. The vector holds two `unique_ptr<Dish>`, and the same call `d->cost()` runs a different function for each.

**Why this example?** the loop is identical for both, and only the object decides which rule runs.

### Brute force

Keep a letter and a number for each order and write an `if` chain wherever a price is needed. It works, but a new dish means finding every chain.

### Optimal

Make `Dish` hold only the promise: a pure virtual `cost` and a virtual destructor. Each child keeps its own number and overrides `cost`. The `unique_ptr<Dish>` deletes through the base, which is why the destructor must be virtual.

## Writing The Solution

Make one `Dish`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: rounding the free cups the wrong way: two cups must give none free.

**Put the common promise in an abstract base and let each class keep its own rule.**
