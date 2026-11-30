The Science Museum in Jaipur sells a ticket to every visitor at the gate. The gate machine writes each ticket number into a list, in the order people came in. The first visitor of the day is at index `0` and the latest visitor is at index `n - 1`.

At closing time, the guard Bhola walks through the halls. The visitors who came in last are the most likely to be still inside, so he wants their ticket numbers.

**Print the ticket numbers of the last `k` visitors, in the order they came in.**

Store the ticket numbers in an array and write one function:

- `lastK(a, k)` returns a new array of size `k` with the last `k` values of `a`, in their original order.

The order matters: the earliest of these `k` visitors comes first and the very last visitor comes last. `k` is at least 1 and at most `n`. If `k` is equal to `n`, print the whole list.
