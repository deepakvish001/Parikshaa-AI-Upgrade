A court has days `1..T` and `n` requests. Request `i` needs the courtroom on every day from `l[i]` to `r[i]`, both included.

Requests arrive **one by one, in some order**. A request is **accepted** if all its days are still free, and then those days are taken. Otherwise it is refused for good.

There are `n!` possible orders. **Add up the number of accepted requests over all of them.** Requests with the same days are still different. Print the sum modulo `1000000007`.

Write the function `totalHeld(T, l, r)` (in Python and C: `total_held`).
