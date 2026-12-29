**For each hall, find the total number of chairs in its `n` rows.**

The first row has `a` chairs and every next row has `d` chairs more than the row just before it: `a`, `a + d`, `a + 2d`, ... . Adding such a list, which grows by the same step each time, gives an **arithmetic series**.

Write the function `totalChairs(a, d, n)` (in Python and C: `total_chairs`) that returns this total.
