A cinema hall has one very long row of `n` seats, numbered `1` to `n`. All are free at the start. You are building the booking desk, which gets two kinds of requests:

- `B k`: a group of `k` wants seats side by side. Book the `k` free consecutive seats that start at the **smallest** seat number, and report that number. If there is no such block, book nothing and report `0`.
- `L x k`: release the `k` seats `x, x + 1, ..., x + k − 1`. Some of them may already be free.

**Report the answer of every `B` request.**

Write the function `seatDesk(n, ops)` (in Python and C: `seat_desk`) that returns these answers in order.
