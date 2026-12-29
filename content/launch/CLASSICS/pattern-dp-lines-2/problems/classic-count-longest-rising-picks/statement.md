You get marks from `n` class tests, in the order the tests were held. Count how many longest strictly rising selections they have.

A **chart** picks some of the tests, keeps them in the same order, and every picked mark must be **strictly higher** than the picked mark before it.

**Among all charts with the largest possible number of tests, how many are there?** Two charts are different if they pick a different set of test numbers, even when the marks look the same. The number can be huge, so give it modulo `1000000007`.

Write the function `countCharts(n, marks)` (in Python and C: `count_charts`) that returns this number.
