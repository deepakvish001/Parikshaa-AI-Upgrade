## Problem

**Give each van its litres and its toll, with every trip counted exactly once.**

## Understand The Problem

The two numbers live at two sizes. Litres are written once for a trip. Toll is written once for a booth. The join puts them side by side by copying the trip's row for every booth.

> **Note:** The toll was right, so nobody doubted the query. After a join, one sum can be right while its neighbour is wrong.

## Coming Up With The Solution

Van V14 has 1 trip with 2000 litres and tolls of 6500, 4000 and 6500 at 3 booths. **Why this example?** It is Lalitha's own complaint, and small enough to see every joined row.

The join gives 3 rows, each with 2000 litres. Their sum is 6000, and even `COUNT(*)` says 3 trips. Now add up the tolls first: trip 1 becomes one row with 17000. Joining one row to one row gives 2000 litres, 17000 paise, 1 trip.

`SUM(DISTINCT litres)` also gives 2000 here, which is why people like it. With 2 trips of 1200 litres it says 1200 in place of 2400.

## Writing The Solution

The CTE makes one row for each trip. The `LEFT JOIN` keeps trips without a toll, and `COALESCE` turns their NULL into 0.

[[code-tabs]]

## Testing / Reflection

Check a van with equal loads, a trip with no toll and a lost slip. A quick test for any join: count the rows before and after it; if the number grew, some sum may have grown too. **Time complexity:** one pass over the `e` events and one over the `t` trips, plus grouping, about `O((e + t) log(e + t))`.
