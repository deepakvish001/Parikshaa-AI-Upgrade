## Problem

**Return the rows that come after the last row a reader saw, and a string that names this place for the next call.**

```text
Input        Output
11           ravi 2 1 more
2            ravi 3 5 more
add 1 2100   ravi 4 end
add 2 2400
add 3 2100
add 4 1900
add 5 2100
first ravi
del 2
add 6 2500
next ravi
next ravi
```

Ravi's first page ends at row 1, price 2100. After that place come 3 and 5 with the same price, and then 4. Row 6 costs more, so it stands above.

## Understand The Problem

- The cursor names a place in the order. The row that stood there need not exist any more.
- The order must be total: no two rows may tie, or the place is not clear. The id settles it.
- `None` says the end as it is now, so the reader does not have to ask for one more empty page.

> **Note:** The cursor travels to the reader and back, so the server keeps nothing for a reader who closes the app.

## Coming Up With The Solution

### Example 1: three rows of one price

Take `size` 1 and rows 4, 6 and 9, all at price 800. The first page shows 4 and the cursor is `800:4`. Now row 4 is deleted and row 5 is added at 800. The next page takes the first pair after price 800 and id 4: that is row 5, then 6, then 9.

**Why this example?** Price alone would end the list after row 4, and looking for row 4 itself would find nothing.

### Brute force

Look through the whole table for each place on the page. With 2000 rows and 50 places that is 100000 comparisons for one page.

### Optimal

Turn each row into a key, minus the price and then the id, so that the list is simply growing. Keep the keys larger than the cursor's key, cut `size` of them, and look whether one more is left. In a real database an index on price and id goes straight to that key, so page 500 costs as much as page 1.

## Writing The Solution

Read the input, call `page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per page and the extra space is O(n).

Common mistake: Paging by a count, "skip 40, take 20". It works in every test with a quiet table, and in the morning rush of the mandi it repeats and loses rows.

**A cursor holds a place in a total order, never a count and never a row that has to be alive.**
