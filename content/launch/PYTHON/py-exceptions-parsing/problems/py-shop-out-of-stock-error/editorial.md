## Problem

**How can a failed order tell the caller exactly which item was short and by how much?**

```text
Input    Output
1 3      ok 2
rice 5   rice: wanted 4, left 2
rice 3   dal: wanted 1, left 0
rice 4   rice 2
dal 1    dal 1
         errors 2
```

The first order leaves 2 of `rice`. The next asks 4, so `sell` raises an error with item `rice`, wanted 4 and left 2. `dal` is not in the stock, so left is 0.

## Understand The Problem

- Selling exactly what is there is fine and leaves 0.
- Every error object is kept and read again after all the orders.

> **Note:** each error must remember its own details.

## Coming Up With The Solution

### Example 1: two short orders

Say there are 6 pens. An order of 10 raises an error holding 10 and 6, and the stock stays 6. An order of 8 raises another holding 8 and 6. Later the program prints shortfalls 4 and 2, one from each object.

**Why this example?** it shows that two errors of one class hold different data and that failures change nothing.

### Brute force

Return a special value and keep a list of failed orders in the program. It works, but the caller can forget to check the value, and the details must be passed around by hand.

### Optimal

Make `OutOfStock` a subclass of `Exception`. Its `__init__` passes the message to `super().__init__` and stores `item`, `wanted` and `left` on `self`. `sell` finds the current quantity with `get`, raises the error when it is less than `qty`, and only then subtracts. The caller catches it by name and reads the attributes.

## Writing The Solution

Read the input, call `sell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n + q).

Common mistake: saving the details on the class, so every saved error shows the last one.

**An exception is an object, so give it the data the handler needs.**
