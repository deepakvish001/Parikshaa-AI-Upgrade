## Problem

**Find the sick rows on the border and place new rows between them and their nearest sick rows.**

```text
Input      Output
1          2 0 1
8 2 3 3    1.000000 0.000000
0 0 1      4.000000 0.000000
2 0 1      0.200000 0.000000
10 0 1
3 1 0
0 3 0
10 1 0
11 0 0
10 -2 0
0 1 0
50 25 10
```

The seeds are rows 0 and 1. The third draw comes back to row 0, whose nearest sick row is row 1, and 10 percent of the way is 0.2.

## Understand The Problem

- Step 1 looks at all rows, step 2 only at sick ones.
- Copies of a row are real neighbours; only the row itself is left out.
- The number `q` is smaller than `k` when few rows are sick.

> **Note:** A sick row with only healthy neighbours is perhaps a wrong label, so it makes no new rows. One deep among sick rows teaches the model nothing new.

## Coming Up With The Solution

### Example 1: five plants on a line

Sick rows at 0 and 6, healthy ones at 1, 5 and 9, `k` = 2. The row at 0 has healthy neighbours at 1 and 5: all healthy, no seed. The row at 6 has 5 and 9: no seed either. Move the healthy one from 5 to 20: now 0 sees 1 and 6, one of two is healthy, and it is a seed.

**Why this example?** It shows that one moved plant can switch a seed on.

### Brute force

Sort all rows again for each sick row and each draw. With 500 sick rows and 10,000 rows, step 1 alone sorts 5 million entries and works out each distance in Python.

### Optimal

Work out one table, sick rows against all rows, from $|a|^2 + |b|^2 - 2ab$; whole numbers keep it exact. Store `distance * n + index`, so no two entries are equal. Put a huge value where a row meets itself. A partition gives the `k` smallest in each line. The sick columns of the same table, sorted, give the partners. Seeds, partners and gaps are then index arrays.

## Writing The Solution

Read the input, call `border_points`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r n d + r^2 log r) and the extra space is O(r n).

Common mistake: Sorting by distance and dropping the first place. With a copy of the row in the data, that place may belong to the copy, and the row stays its own neighbour.

**Leave a row out by its index, never by its distance of 0.**
