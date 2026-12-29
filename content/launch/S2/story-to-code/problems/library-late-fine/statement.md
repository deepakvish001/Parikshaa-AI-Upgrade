You get `q` book returns, each with the number of late days and the price of the book. Find the fine of each. The rules are:

- Late days **1 to 7** cost **2 rupees** per day.
- Late days **8 to 30** cost **5 rupees** per day.
- Every late day **after day 30** costs **10 rupees**.
- The fine is **never more than the price of the book**. If the days add up to more, the reader pays the price of the book instead.

Each day is charged at the rate of its own slab. So a book that is 10 days late pays 7 × 2 + 3 × 5 = 29 rupees, not 10 × 5 = 50. A book that comes back on time has 0 late days and pays 0.

Write it with two functions:

- `fineOf(d, p)` returns the fine of one return;
- `lateFines(days, price)` gets the array of late days and the array of prices and returns a new array of fines, one per return, by calling `fineOf`.

The program around them reads the input and prints the array your function returns, on one line with single spaces.
