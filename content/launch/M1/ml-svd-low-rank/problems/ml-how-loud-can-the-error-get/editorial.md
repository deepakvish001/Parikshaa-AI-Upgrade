## Problem

**Find how much a relative error can grow when a system is solved, and name the log lines that no solve can give.**

```text
Input               Output
2                   3.000000
2 4                 ok no no ok
2 1                 inf
1 2                 ok ok
0.01 0.01 0.03 0
0.02 0.05 0.005 0
2 2
1 2
2 4
0.01 0
5 0.1
```

The singular values of `[[2, 1], [1, 2]]` are 3 and 1. So the worst growth is 3, and the smallest possible growth is 1/3.

## Understand The Problem

- The number is called the condition number of the table.
- It is at least 1, and it does not change when the table is multiplied by a number.
- As a rule of thumb, a condition number of $10^6$ costs about 6 digits of the answer.

> **Note:** A small determinant says nothing here. The table with 0.001 on its diagonal has the determinant 0.000000001 and the worst growth 1.

## Coming Up With The Solution

### Example 1: a strong and a weak direction

Take the table with 4 and 0.5 on the diagonal. The worst growth is 4 / 0.5 = 8. Let $b = (4, 0)$, so $x = (1, 0)$. Change $b$ by (0, 0.04): that is 1 percent. The solution moves by 0.04 / 0.5 = 0.08, that is 8 percent.

**Why this example?** The true readings lie in the strong direction and the error in the weak one. That is the worst case.

### Brute force

Try many $b$ and $\Delta b$ and keep the largest growth. It comes near the limit but never proves it.

### Optimal

The growth is $\frac{\|\Delta x\|}{\|A \Delta x\|} \cdot \frac{\|A x\|}{\|x\|}$. The second part lies from $s_n$ to $s_1$, the first from $1 / s_1$ to $1 / s_n$. Both can be chosen freely, so every growth from $s_n / s_1$ to $s_1 / s_n$ is possible, and no other. Test $e_{out} \le c \cdot e_{in}$ and $e_{in} \le c \cdot e_{out}$ for all lines together.

## Writing The Solution

Read the input, call `check_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + q) and the extra space is O(n^2 + q).

Common mistake: Using eigenvalues. The table with rows (1, 10) and (0, 1) has only the eigenvalue 1, yet its worst growth is about 102.

**An error can grow, or shrink, by at most the ratio of the largest to the smallest stretch.**
