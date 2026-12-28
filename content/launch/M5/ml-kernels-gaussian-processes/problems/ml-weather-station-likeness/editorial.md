## Problem

**Fill the table that compares each new station with each old one by the given rule, fast and with no rbf value above 1.**

```text
Input                      Output
2                          1.0000000000e+01 4.0000000000e+00 2.5000000000e+01
2 3 2 poly 0.5000 1.00 2   1.2000000000e+01 1.6000000000e+01 1.6000000000e+01
2.00 0.00                  5.6766764162e-01 1.0000000000e+00 1.3533528324e-01
1.00 1.00                  above 0
1.00 5.00
0.00 2.00
4.00 2.00
1 2 1 rbf 0.5000 0.00 1
3.00
3.00
5.00
```

The station (2, 0) has dot products 2, 0 and 8 with the old ones; half of each plus 1, squared, gives 4, 1 and 25.

## Understand The Problem

- The table has one row for each new station and one column for each old one; it is rarely square.
- `gamma` touches only the dot product in `poly`, never `c`.
- Two equal stations must give exactly 1 in `rbf`.

> **Note:** A value above 1 by a hair looks harmless. Later steps take roots such as the root of 2 - 2k, and then it turns into nan.

## Coming Up With The Solution

### Example 1: two stations

Take a = (1, 2) and b = (3, 1). The squared lengths are 5 and 10 and the dot product is 5, so the squared distance is 5 + 10 - 10 = 5. Straight: 4 + 1 = 5. With gamma 0.2 the likeness is exp(-1) = 0.367879.

**Why this example?** Both ways are short enough to check by hand.

### Brute force

Walk over all pairs and readings. With 7.5 million pairs and 8 readings that is 60 million steps in Python, too slow.

### Optimal

`A @ B.T` holds all dot products. For `poly` that is nearly the answer. For `rbf` open the square: length of a squared, plus length of b squared, minus twice the product. The lengths of `A` stand as a column and those of `B` as a row, and broadcasting adds them. Then every negative value becomes 0, and only then comes the exponential.

## Writing The Solution

Read the input, call `likeness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m d) and the extra space is O(n m).

Common mistake: Trusting the opened form to give 0 for equal rows. With readings near 1000 it can give a tiny negative number.

**One matrix product compares all pairs; a floor at 0 repairs the rounding.**
