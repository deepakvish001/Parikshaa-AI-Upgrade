## Problem

**How do you total the plates for every standard, section and snack together?**

```text
Input        Output
1            3
4            6 A poha 1
6 B poha 2   6 B bun 1
6 A poha 1   6 B poha 5
6 B poha 3
6 B bun 1
```

Standard 6 section B ordered `poha` twice, 2 and 3 plates, so that box holds 5. Its `bun` is a different box, and section A is another one.

## Understand The Problem

- A box is fixed by three values together; changing any one of them makes another box.
- `std` is a number, so 2 comes before 10.

> **Note:** only combinations that were really ordered appear.

## Coming Up With The Solution

### Example 1: two classes and one snack

Take the orders 3 A bun 2, 3 B bun 1 and 3 A bun 4. The keys are (3, A, bun) and (3, B, bun). The first gets 2 plus 4, which is 6, and the second gets 1. Grouping by standard and snack alone would give one box of 7 and lose the sections.

**Why this example?** it shows what goes wrong when one key is left out.

### Brute force

Keep a dictionary whose key is the three values as a tuple, add the plates into it, and sort the keys at the end. It is correct, but all of the bookkeeping is your own loop.

### Optimal

`groupby` takes a list of columns and makes one group for each different combination that occurs. Summing `plates` gives the total of every box. The result is sorted by the first key, then the second, then the third, each in its own type. `as_index=False` returns the keys as normal columns instead of a multi-level index.

## Writing The Solution

Read the input, call `kitchen_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: joining the keys into one text such as `10 A bun`; text is sorted letter by letter, so 10 lands before 2.

**Give `groupby` a list and every key keeps its own type and its own place.**
