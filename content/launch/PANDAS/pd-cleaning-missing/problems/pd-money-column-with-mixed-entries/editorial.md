## Problem

**What is the total of the readable amounts, and how many cells cannot be read?**

```text
Input                      Output
1                          3500 1
4
Rs300 lost 1,200 Rs2,000
```

In sample 1 the three readable cells are 300, 1200 and 2000, a total of 3500. The word lost gives one unreadable cell.

## Understand The Problem

- A number cell is always readable.
- Only commas and one Rs at the start may be removed.
- Whatever is left must be digits only.

> **Note:** The column is of dtype object, so each cell keeps its own type.

## Coming Up With The Solution

### Example 1: a number beside text

Take the cells 80, Rs1,000 and 9kg. As text they are 80, Rs1,000 and 9kg. After cleaning: 80, 1000 and 9kg. The total is 1080 and one cell is unreadable.

**Why this example?** It has a real number, a cleaned text and junk.

### Brute force

Check each cell with a loop over its characters. It is correct but long; pandas can do each step on the whole column.

### Optimal

First astype(str), so that numbers become text too. Then remove commas and use removeprefix for the Rs. fullmatch on digits marks the readable cells. Convert just those to integers, add them, and count the others.

## Writing The Solution

Read the input, call `total_amount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) per case and the extra space is O(n).

Common mistake: Using .str straight on the mixed column turns every number cell into a missing value, without any error.

**Make the types the same before you clean.**
