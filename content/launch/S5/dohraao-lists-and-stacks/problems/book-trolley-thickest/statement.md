Keep track of the thickest book in a row where books are added and removed only at the two ends.

There are `q` operations, in order:

- `1 x`: put a book of thickness `x` millimetres at the **left** end;
- `2 x`: put a book of thickness `x` at the **right** end;
- `3`: take off the **left** end book;
- `4`: take off the **right** end book;
- `5`: ask how thick the thickest book is now.

**For every question `5`, print the thickness of the thickest book**, or `-1` if the trolley is empty. A book is only taken off when the trolley is not empty, and there is at least one question.

Write `runTrolley(ops)` (in Python and C: `run_trolley`) that returns all the answers in order.

There can be `10^5` operations, so looking at every book for every question is too slow.
