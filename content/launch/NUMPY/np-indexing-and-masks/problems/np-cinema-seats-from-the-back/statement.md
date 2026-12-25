A cinema has one long row of `n` seats. `seats[i]` is the ticket number of the person on seat `i`. The usher checks the **last** seat first, then moves towards the front, looking only at every `k`-th seat.

**Write the function `back_seats(seats, k)`.** `seats` is a 1-D `int64` array and `k` is a positive integer. Return the ticket numbers on seats `n`, `n - k`, `n - 2k`, ... (seats are numbered from 1), in this order, as far as the seat number stays at least 1.

The result must be a **view** of `seats`, not a copy: it must use the same memory. The program prints `copy` if it does not. Do not change `seats`.
