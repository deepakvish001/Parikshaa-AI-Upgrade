## Problem

**Find the log density of the readings and the mean and variance at new hours when hours are linked only through landmarks, without an n by n matrix.**

```text
Input         Output
1             -2.96824468
1 1 2 2 1 1   2.00000000 0.66666667
0             0.00000000 2.00000000
3
0
0 50
```

The single landmark sits on the reading, so nothing is lost: the model gives the usual answer, two thirds of the reading and a variance of 0.666667.

## Understand The Problem

- `q` can never exceed the true variance: far from all landmarks it is 0.
- The new hour keeps its full variance `s`, so the model is unsure there.
- `v` is a variance and belongs to the readings only.

> **Note:** The mean could come from a plain ridge on `m` columns. The density needs the determinant as well, and that is where most mistakes hide.

## Coming Up With The Solution

### Example 1: one landmark, two readings

Let B be the column (1, 1), v = 1 and y = (2, 0). Then S = 1 + 2 = 3 and b = 2. The fit is (4 - 4/3) / 1 = 2.6667, and the determinant of C is 3 times 1 to the power 1, which is 3. Directly, C is 2 on the diagonal and 1 beside it: determinant 4 - 1 = 3.

**Why this example?** Both sides can be checked by hand, the big one and the small one.

### Brute force

Build C and solve it. With 20,000 readings it needs 3.2 GB and trillions of steps.

### Optimal

Factor M into L times its transpose. Then Q is B times its transpose, where B is found by solving L against the kernel between landmarks and readings. The inverse of vI + BB' only needs S = vI + B'B, of size m, and det C is det S times v to the power n - m. Write everything with the triangle of S: the fit is y'y minus a sum of squares, over v; the mean is a product of two solved vectors; the variance is s, minus the part the landmarks can explain, plus v times the part the readings left open.

## Writing The Solution

Read the input, call `landmark_gp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m^2 + r m^2) and the extra space is O(n m).

Common mistake: Starting the variance from q(x, x). The model would then be most certain exactly where no landmark stands.

**When a big matrix is noise plus something thin, do all the work in the thin part.**
