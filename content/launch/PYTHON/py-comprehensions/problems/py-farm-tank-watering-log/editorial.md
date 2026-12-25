## Problem

**How do you serve orders from one shrinking tank and stop at the right one?**

```text
Input      Output
2 3 10 4   2 3 3
0 1 4      2331461
1 2 3      0 4 0
0 1 5      0 0 3
1 0 1
```

The tank has 10 litres. After 4 and 3 litres only 3 remain, so the order for 5 ends the work. Three orders were read and two poured.

## Understand The Problem

- The order that does not fit is read, but nothing is poured and nothing is noted.
- An order equal to the water left is poured.
- The grid needs one separate list per row.

> **Note:** a later small order must not be served after the stop.

## Coming Up With The Solution

### Example 1: a stop in the middle

Take a tank of 8 and orders of 5, 4 and 2 litres. The first leaves 3. The second needs 4, which is more, so the loop breaks. The order of 2 would fit, but it is not read. The result is 1 poured, 2 read, 3 left.

**Why this example?** a filter would have served the third order too.

### Brute force

Keep a list of poured orders and add it again every time you need a total. It is right, but the work grows with the square of the number of orders, too slow at 40000.

### Optimal

This job has a state that changes (`left`), a point to stop, and a call made for its effect. A plain `for` loop with `break` shows all three. It takes one order at a time from the iterator, so none is read after the stop. The grid is the one place for a comprehension: `[[0] * c for _ in range(r)]` makes a new row each time.

## Writing The Solution

Read the input, call `water_plots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + r * c) and the extra space is O(r * c).

Common mistake: writing `[[0] * c] * r`; all rows are then the same list and one order waters a whole column.

**Use a comprehension to build a collection, and a loop to carry out a process.**
