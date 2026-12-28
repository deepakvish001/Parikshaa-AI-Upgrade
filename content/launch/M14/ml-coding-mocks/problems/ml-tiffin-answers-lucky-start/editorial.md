## Problem

**Draw `k` starting centres from weighted rows with given random numbers, then run the weighted loop.**

```text
Input      Output
1          1 3
4 1 2 10   0 0 1 1
0          0.666667
1          5.000000
4          2 0.533333
6
1 2 1 1
0.25 0.5
```

Row 1 has 2 of the 5 homes and is drawn first. Row 3 is 5 away from it, so its chance is 25 of 35, and the mark 17.5 falls into it.

## Understand The Problem

- A row of weight 0 can never be drawn, except row 0 when every chance is 0.
- It still picks a centre and is printed with the others.
- The last round, in which nobody changes, is counted.

> **Note:** Think of each row as `w` equal homes. Every rule here is the old rule for the long list of homes, only without writing the list.

## Coming Up With The Solution

### Example 1: rows 0, 2, 10 with weights 1, 4, 1

Row 0 is the first centre. The chances are now 0, 4 * 4 = 16 and 1 * 100 = 100, in all 116. A mark of 0.1 * 116 = 11.6 takes row 1; a mark of 0.5 * 116 = 58 takes row 2.

**Why this example?** The far row wins most of the time, although it has only one home: the square of the distance is strong.

### Brute force

Repeat every row `w` times and run the old code. With 10,000 rows of weight 1000 that is 10 million rows.

### Optimal

Keep `near`, the squared distance to the nearest drawn centre, and take the minimum with each new one. A running sum of `w * near` finds the drawn row. In the loop, sum weights and weighted rows for every centre and divide where the weight is above 0.

## Writing The Solution

Read the input, call `group_answers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k * d * limit) and the extra space is O(n * k * d).

Common mistake: Using the distance to the newest centre only. Then a row beside an older centre looks far away and is drawn again.

**A weight is a row repeated, in the draw, in the mean and in the spread.**
