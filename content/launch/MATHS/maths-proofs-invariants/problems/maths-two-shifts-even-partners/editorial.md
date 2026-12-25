## Problem

**Split the sorters into two shifts so that each has an even number of partners in his own shift.**

```text
Input   Output
5       01110
01110
10000
10000
10001
00010
```

Shift 1 holds sorters 2, 3 and 4, and no two of them are partners. Shift 0 holds 1 and 5, who are not partners either, so every count is zero.

## Understand The Problem

- `rows[i][j]` is `1` when sorters `i` and `j` are partners.
- Only partners in the same shift are counted, and zero is even.
- A split always exists, so there is no impossible case.

> **Note:** Many splits work. A checker accepts any of them.

## Coming Up With The Solution

### Example 1: a star with three leaves

Sorter 1 is partner of 2, 3 and 4. Three is odd, so remove 1 and flip the pairs among 2, 3, 4: they become a triangle, all even. Put them all in shift 0. Now sorter 1 counts his partners in shift 1: none, which is even, so he goes to shift 1. Result 1000.

**Why this example?** It shows the flip turning an odd office into an easy one.

### Brute force

Try every split: 2 to the power 600 is far beyond any computer.

### Optimal

Peel odd sorters one at a time, flipping pairs among their partners. Rows stored as bits make each flip fast. When all counts are even, give everyone left shift 0. Then put the removed sorters back in reverse order, each into the shift with an even count of the partners he had when removed. The proof checks the parity of each partner in both shifts.

## Writing The Solution

Read the input, call `splitShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-two-shifts-even-partners-run]]

The time complexity is O(n^2) set operations on n-bit rows and the extra space is O(n^2).

Common mistake: using the original partners when putting a sorter back, instead of the partners he had when removed.

**To keep parity through a deletion, flip the neighbourhood.**
