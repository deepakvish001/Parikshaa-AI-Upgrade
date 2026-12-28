## Problem

**Recover every hidden spend from the leave-me-out averages, and mark those that the table does not fix.**

```text
Input            Output
1                10.000000 20.000000 30.000000 60.000000 30.000000
5 1
3 3 4 4 4
25 20 40 30 40
```

The areas give the sums 30 and 120 and the average 30, and each shown number then gives one spend: 10, 20, 30, 60, 30.

## Understand The Problem

- The average $A$ is not given; it has to come out of the table.
- A customer alone in an area shows exactly $A$.
- One lone customer can be known, two or more cannot.

> **Note:** A model does the same without any algebra. It learns "small number in this area, large spend", shines in training and fails on new customers.

## Coming Up With The Solution

### Example 1: one area by hand

One area with two customers, m = 1, shown 6 and 4. Here the divisor is 2, so the total is 10 times 2 = 20. It holds the sum once and twice A: S + 2A = 20. All customers are in this area, so S = 2A, and A = 5, S = 10. The spends are 10 + 5 - 12 = 3 and 10 + 5 - 8 = 7.

**Why this example?** The larger shown number belongs to the smaller spend.

### Brute force

Treat all n spends as unknown and solve n equations. That takes about n cubed steps, hopeless for 30,000 rows.

### Optimal

Let $D_c = n_c - 1 + m$ and $E_c$ be the sum of the shown numbers of an area. Adding its rows gives $D_c E_c = (n_c - 1) S_c + n_c m A$, so $S_c$ follows from $A$. If a lone customer exists, his shown number is $A$. If not, put all $S_c$ into $\sum S_c = nA$ and solve for $A$. Then $y_i = S_c + mA - D_c e_i$. A lone customer gets what is left of $nA$; if several are left, only their sum is fixed.

## Writing The Solution

Read the input, call `read_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using the average of the shown numbers as $A$. Areas of different sizes break it.

**Leaving a row out of its own average does not hide the row, it writes it with a minus sign.**
