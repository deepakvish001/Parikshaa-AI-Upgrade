## Problem

**For each title count the rows in which its copies are not all side by side.**

```text
Input   Output
3       6 0 0
2 1 1
```

There are 4!/2! = 12 rows. Title 1 as one block leaves 3 things, so 3! = 6 rows. 12 - 6 = 6.

## Understand The Problem

- Copies of one title cannot be told apart, so a row is only its sequence of titles.
- Together means one block with nothing in between.
- A title with one copy is never split.

> **Note:** The answer is wanted modulo 1000000007, so division is done with inverses.

## Coming Up With The Solution

### Example 1: two titles, three and one

Take copies 3 and 1. All rows are 4!/3! = 4. Title 1 as a block leaves 2 things: 2 rows, so 4 - 2 = 2 rows split it.

**Why this example?** Both numbers are small enough to write down: aaab, aaba, abaa, baaa.

### Brute force

Make every row and test each title. With 200000 books the number of rows has hundreds of thousands of digits.

### Optimal

Equal copies can be swapped without any change, so all rows number S!/(c1!·...·ck!). For title j, glue its copies into one block. Now there are S - cj + 1 things, and only the other titles have equal copies, which gives (S - cj + 1)! divided by their factorials. Every row with j together matches exactly one of these, so subtracting leaves the split rows. Keep the product of all inverse factorials once, and multiply by cj! to take title j out of it.

## Writing The Solution

Read the input, call `splitRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-shelf-copies-spl-run]]

The time complexity is O(S + k) and the extra space is O(S).

Common mistake: rebuilding the product for every title. It turns a linear solution into a quadratic one.

**Count everything, then take away the rows where the group is glued into one.**
