## Problem

**Compute what each shed can make from its own middle columns, join the parts, and count the numbers on the belts.**

```text
Input             Output
1                 2.000000 1.000000
2 2 3 2 2         7.000000 -1.000000
2 1               7.000000 1.000000
0.00 0.00 -1.00   8
5.00 0.00
1.00 0.00
0.00 1.00
1.00 -1.00 2.00
0.00 1.00 1.00
1.00 0.00
2.00 1.00
1.00 -1.00
```

Shed 0 has the middle columns 0 and 1, shed 1 has column 2. The parts add up to (2, -1) and (2, 1), and `b2` lifts the first column by 5.

## Understand The Problem

- The largest absolute value printed for a shed is of its part, before `b2`.
- A shed with no column sends no part, but it still receives `Y`.
- `n · o` numbers make up one part, and also the whole of `Y`.

> **Note:** The middle table has `n · f` numbers. It never travels, and that is the gain when `f` is much larger than `o`.

## Coming Up With The Solution

### Example 1: one row, two columns

The middle row is (3, 4). The rows of the second table are (1, 0) and (2, 5), and `b2` is (1, 1). Shed 0 gives (3, 0), shed 1 gives (8, 20). The sum is (11, 20), with `b2` (12, 21).

**Why this example?** Both sheds add to the same output number, 3 and 8. So the outputs are not cut; they are added.

### Brute force

Compute each middle number with plain loops and add its share to the part of its shed. In the largest case that is 300 · 300 · 120, almost 11 million steps, slow in plain Python.

### Optimal

Each middle column uses one column of `W1`, one number of `b1` and one row of `W2`. A shed therefore takes one slice `s` and computes a small block product. The `max` looks at one number at a time, so it can be done before anything is joined. For the count, `busy` sheds hold columns: `busy - 1` parts go in and `k - 1` copies of `Y` go out.

## Writing The Solution

Read the input, call `split_block`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · f · (d + o)) and the extra space is O(k · n · o).

Common mistake: Letting every shed add `b2`. The sum then holds it `k` times, and with one shed the fault does not show.

**Cut where the first table ends and the second begins, and only the outputs must meet.**
