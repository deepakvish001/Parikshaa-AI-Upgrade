## Problem

**Add the middle line of the product of two tables without making the product, and count the work saved.**

```text
Input     Output
1         790.0000 6
2 3
2 1 0
1 0 4
100 150
200 50
80 60
```

The two singers get 400 and 390, together 790. The product has 12 multiplications inside, and only 6 of them belong to the pays.

## Understand The Problem

- Row i of `A` and column i of `B` belong to the same singer.
- The number of songs may be larger or smaller than the number of singers.
- With one singer the product is a single number, so nothing is saved.

> **Note:** The same pairs come up when you start from the songs. That is why the trace of AB and the trace of BA are always the same number.

## Coming Up With The Solution

### Example 1: two singers and one song

Hours 3 and 2, rates 10 and 40. The pays are 30 and 80, the total 110. The full product also holds 3 · 40 and 2 · 10, which nobody asked for. So 4 - 2 = 2 multiplications are saved.

**Why this example?** It is small enough to see the two useless places of the product.

### Brute force

Loop over the singers and, inside, over the songs. It does the right p · q steps, but one by one in Python.

### Optimal

Write the total as a double sum. It holds each product of place (i, j) of `A` with place (j, i) of `B` once. Turn `B` over, multiply the two tables place by place and add all of it. The work is p · q, so p · p · q - p · q is saved.

## Writing The Solution

Read the input, call `total_pay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p q) and the extra space is O(p q).

Common mistake: Multiplying `A` and `B` place by place without turning `B`. When both are square no error appears, only a wrong total.

**Before you make a big table, ask which of its places you will read.**
