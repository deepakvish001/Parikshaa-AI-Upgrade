## Problem

**Which template holds tables of any shape and type, and can flip and multiply them?**

```text
Input      Output
6          35 3
Q 0 0 2    0 0
Q 0 1 3    0 0
P 0 0 10   done
P 1 0 5
P 1 1 1
COST
```

Only scene 0 needs props: 2 and 3 of the first two. Its cost is 35 at shop 0 and 3 at shop 1, and the other two rows are zero.

## Understand The Problem

- The three tables have different shapes, and `S` holds strings.
- `flip` changes the type: 3 by 4 becomes 4 by 3.
- A cost can reach 4 times 10^12, so `T` is `long long` there.

> **Note:** only the functions that are really used are built, so a `Grid<string, 2, 3>` is fine although strings cannot be multiplied.

## Coming Up With The Solution

### Example 1: one cell of a product

Let `a` be 2 by 2 with rows (1, 2) and (3, 4), and `b` be 2 by 1 with values 5 and 6. Row 0 gives 1*5 + 2*6 = 17. Row 1 starts again from zero and gives 3*5 + 4*6 = 39. The result is 2 by 1.

**Why this example?** each cell uses one row of the left table and one column of the right one, with a new sum.

### Brute force

Write `Grid34`, `Grid42`, `Grid32` and so on by hand. The loops are the same in all of them with different numbers, and a fix must be made in each copy.

### Optimal

Make `R` and `C` template parameters and store `T cell[R][C]{}`, where the braces set every cell to `T{}`. `flip` returns `Grid<T, C, R>`. `operator*` is itself a template on `K` and takes `Grid<T, C, K>`, so the compiler refuses shapes that do not fit. The sum has type `T`.

## Writing The Solution

Make one `Grid`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * R * C * K) and the extra space is O(R * C).

Common mistake: keeping the sum in an `int`, so large costs come out wrong although the table is `long long`.

**Put the sizes in the type, and the compiler checks the shapes for you.**
