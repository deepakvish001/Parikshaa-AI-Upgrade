Meena ma'am runs the library of a school in Pune. The library has `n` shelves in one row, numbered from 1 to `n`. Each shelf holds some books, and a shelf can be empty.

To make the room tidy, she gives `q` orders, one by one. Each order says two shelf numbers `i` and `j`: **move all the books of shelf `i` to shelf `j`, and all the books of shelf `j` to shelf `i`**. In other words, the two counts **swap**.

**After all the orders, print the number of books on every shelf, from shelf 1 to shelf `n`.**

Write the function `swapAt(a, i, j)`. It gets the array `a` of book counts and two **box numbers** `i` and `j` (counted from 0), and returns nothing. It must **change the caller's array**: after the call, box `i` holds the old count of box `j` and box `j` holds the old count of box `i`. The program around it reads the input, calls `swapAt(a, i - 1, j - 1)` for each order and prints `a` on one line with single spaces.

An order can name the same shelf twice (`i = j`). Then nothing changes, and the shelf keeps its books.
