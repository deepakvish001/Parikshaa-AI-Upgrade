## Problem

**Which comparator sorts students by points, high to low, and then by roll, for every int value?**

```text
Input   Output
3       9 80
4 50    2 65
9 80    4 50
2 65
```

80 beats 65 and 65 beats 50, so the rolls print as 9, 2, 4.

## Understand The Problem

- `qsort` passes addresses of two elements as `const void *`.
- Only the sign of the result matters.
- Points use the whole range of `int`, so two of them can be about 4 billion apart.

> **Note:** rolls are different, so the order is always fixed.

## Coming Up With The Solution

### Example 1: two totals that are very far apart

Compare 2000000000 with -2000000000. Their difference is 4000000000, which no int holds. The test `x->points > y->points` is simply true, so the comparator returns -1 and the first student stays in front.

**Why this example?** a subtraction would give the wrong sign exactly here.

### Brute force

Pick the best remaining student n times. It is clearly right, but it costs n squared steps, about 400 million for 20000 students.

### Optimal

Turn each `const void *` into `const struct Student *`. If the points differ, return -1 when the first has more and 1 otherwise. If they are equal, return `(x->roll > y->roll) - (x->roll < y->roll)`. No step can overflow, and `qsort` does the rest in about n log n comparisons.

## Writing The Solution

Read the input, call `byPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: returning `y->points - x->points`, or casting a wider difference back to int.

**Compare values, do not subtract them.**
