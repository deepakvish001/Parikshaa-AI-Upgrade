A court has the days `1..T`. There are `n` hearing requests. Request `i` needs the courtroom on every day from `l[i]` to `r[i]`, both included.

The requests reach the clerk **one by one, in some order**. She **accepts** a request if all its days are still free, and then those days are taken. Otherwise she refuses it for good.

There are `n!` possible orders. **Add up the number of accepted requests over all of them.** Requests with the same days are still different requests. Print the sum modulo `1000000007`.

Write the function `totalHeld(T, l, r)` (in Python and C: `total_held`).
