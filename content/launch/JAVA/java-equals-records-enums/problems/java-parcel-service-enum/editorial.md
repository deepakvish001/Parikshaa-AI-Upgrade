## Problem

**Which enum knows the charges of each service and computes the price of an item?**

```text
Input        Output
3            18
LETTER 101   48
PARCEL 100   unknown
Letter 5     POSTCARD 0
             LETTER 1
             PARCEL 1
```

`LETTER 101` has two started blocks, so 12 + 2 * 3 = 18. `PARCEL 100` has one block, so 48. `Letter` differs in capitals and prints `unknown`. The counts follow in declaration order.

## Understand The Problem

- A block counts as soon as it starts.
- `values()` gives the constants in the order you wrote them, so the order is part of the answer.

> **Note:** `valueOf` accepts only the exact name and throws `IllegalArgumentException` for anything else; the program catches it.

## Coming Up With The Solution

### Example 1: a parcel just over two blocks

Send `PARCEL 201`. The blocks are (201 + 99) / 100 = 3 with integer division. The price is 40 + 3 * 8 = 64. For 200 grams the same formula gives 299 / 100 = 2 blocks and 56 rupees.

**Why this example?** it shows both sides of the edge between two and three blocks.

### Brute force

Compare the name with three strings and add the block charge in a loop, 100 grams at a time. It works, but every new service needs a new branch in several places.

### Optimal

An enum constant is an object made once. Declare `POSTCARD(6, 0), LETTER(12, 3), PARCEL(40, 8);`, keep the two numbers in `private final` fields, and set them in the constructor. The method `cost` uses the fields of the constant it is called on: `fixed + perBlock * ((grams + 99) / 100)`. Adding a service is then one new line, and the loop over `values()` shows it without any change.

## Writing The Solution

Make one `Service`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `grams / 100`, which drops the started block, or `grams / 100 + 1`, which charges an extra block for an exact hundred.

**Put the data inside the constant, and the `if` chain disappears.**
