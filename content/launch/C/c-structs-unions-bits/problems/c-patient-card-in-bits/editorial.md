## Problem

**How do you keep a card with small fields and turn it into one number with a fixed layout?**

```text
Input     Output
58025 2   41 5 0 0 7 58025
D 1       41 5 0 0 0 681
A 90      3 5 0 0 0 643
```

The code 58025 is 41 plus 5 shifted by 7 plus 7 shifted by 13. Adding one drip turns 7 into 0, and 41 plus 90 keeps only 3.

## Understand The Problem

- The place of every field in the code is given by the table.
- The program changes the members itself, so their width decides the result.

> **Note:** the compiler may place bit fields in any order, so the struct must not be copied byte by byte into the code.

## Coming Up With The Solution

### Example 1: a field that overflows

Start with code 0 and set the ward to 18. The field has 4 bits and keeps 2. The code is 2 shifted by 7, which is 256. Then add 9 to the drips: 3 bits keep 1, and the code grows by 8192 to 8448.

**Why this example?** it shows both the cutting and the shifting.

### Brute force

Use five plain `unsigned` members and write `%= 128` after each change. It needs that line at every place of change, and here the changes are in code you cannot edit.

### Optimal

An unsigned bit field of width `w` stores a value modulo 2 to the power `w`, which the C standard fixes. So the members behave correctly whoever changes them. The layout of bit fields in memory is left to the compiler, so `packCard` shifts each member to the place in the table and joins with `|`. `unpackCard` shifts right and masks with 127, 15, 1, 1 and 7.

## Writing The Solution

Read the input, call `packCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using normal members, or trusting the memory layout of the struct to match the table.

**Let bit fields limit the values and let shifts fix the layout.**
