The inner loop does not have to start at 1. Its start can **depend on the outer variable**. This is the most useful trick in the chapter.

Suppose 4 players must each play every other player once. The match between players 1 and 3 is the same as the match between 3 and 1, and nobody plays against himself. So we want each pair **once**, with the smaller number first: `i < j`. The inner loop starts just after `i`:

```text
for i = 1 to n:
    for j = i + 1 to n:
        use the pair (i, j)
```

Example 2 prints every such pair and then the count. For n = 4 it prints the 6 pairs (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4) and then 6.

Draw the pairs in a 4 by 4 grid, with `i` as the row and `j` as the column. They fill only the part above the diagonal, a **triangle**. That is where the name comes from. There are three common ranges:

| inner loop | pairs it gives | for n = 4 |
|---|---|---|
| `j = 1` to n | every (i, j), also (3, 1) and (2, 2) | 16 |
| `j = i` to n | i <= j, the same number may repeat | 10 |
| `j = i + 1` to n | i < j, two different numbers, each pair once | 6 |

Pick the range from the question. "Two different players" means `j = i + 1`. "Two numbers, the same one may be used twice" means `j = i`. "Order matters", like a first and a second prize, means `j = 1` with a check that `j` is not equal to `i`.
