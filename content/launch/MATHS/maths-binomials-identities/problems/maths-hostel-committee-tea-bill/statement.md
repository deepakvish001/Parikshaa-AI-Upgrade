**For each question `(L, R, k)`, find the total cost of the days `L` to `R`, both included, modulo `1000000007`.** Day `i` costs `i · C(i, k)` rupees.

`C(i, k)` is the number of ways to choose `k` students out of `i`, and it is `0` when `k > i`. (On day `i` there are `i` students; the warden makes one list for every committee of `k`, and each list costs `i` rupees of tea.)

There are `q` questions. Write the function `teaBills(queries)` (in Python and C: `tea_bills`) that returns the answers in order.
