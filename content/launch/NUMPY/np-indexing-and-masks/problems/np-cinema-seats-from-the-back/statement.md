**Write the function `back_seats(seats, k)`.** `seats` is a 1-D `int64` array of `n` ticket numbers (`seats[i]` is on seat `i`) and `k` is a positive integer. Return the tickets on seats `n`, `n - k`, `n - 2k`, ... (seats are numbered from 1), in this order, as far as the seat number stays at least 1.

The result must be a **view** of `seats`, not a copy: it must use the same memory. The program prints `copy` if it does not. Do not change `seats`.
