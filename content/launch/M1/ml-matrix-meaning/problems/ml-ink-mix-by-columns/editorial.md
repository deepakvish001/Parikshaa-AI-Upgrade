## Problem

**Find the grams of every powder after the given ml of each bottle go into one tray.**

```text
Input               Output
1                   8.000000 7.000000
2 3
1.000 0.000 2.000
0.500 3.000 1.000
4.00 1.00 2.00
```

The three bottles bring (4, 2), (0, 3) and (4, 2). Their sum is (8, 7), one number for each powder.

## Understand The Problem

- A column is one bottle, and `amounts` has one number for each column.
- The answer has `p` numbers, one for each row, however many bottles there are.
- A bottle with 0 ml changes nothing.

> **Note:** The same numbers can be read by rows: each answer is the dot product of a row and `amounts`. Both ways of reading give the same result, but the columns tell you what the result is made of.

## Coming Up With The Solution

### Example 1: two bottles and two powders

Bottle 1 is (2, 1) and bottle 2 is (0, 5). Pour 3 ml and 2 ml. Bottle 1 brings (6, 3). Bottle 2 brings (0, 10). The tray holds (6, 13).

**Why this example?** The second powder comes from both bottles, so you can see the columns being added.

### Brute force

Two loops, one over bottles and one over powders. It is right, and it does `p` times `n` small steps in slow Python.

### Optimal

A bottle's part is its column multiplied by one number. Adding all these parts is the definition of `inks @ amounts`. The sign `@` needs the number of columns to be equal to the length of the list, and it returns one number for each row.

## Writing The Solution

Read the input, call `ink_tray`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p n) and the extra space is O(p).

Common mistake: Writing `inks * amounts` and adding along the wrong axis. That gives a total for each bottle. On a square table the shape looks right, so the error hides.

**A matrix times a vector pours each column in by its own amount.**
