A print shop has one machine and, at minute `0`, a pile of `m` files from `n` clients. File `j` belongs to client `client[j]` and takes `minutes[j]` minutes to print. A file cannot be stopped in the middle, but the files can be printed in **any order**.

Before the first file, and again every time the next file belongs to a different client than the one before it, the machine needs `s` minutes to change the paper.

A client is finished when the **last** of their files is printed. The shop pays client `i` exactly `rate[i]` rupees for every minute from minute `0` until that client is finished. Each client is paid once per minute, however many files they gave.

**Find the smallest total the shop can pay, and the order in which the clients get finished.** If several orders of clients give that smallest total, take the one that is smallest when compared number by number from the start.

Write the function `pressOrder(n, s, rate, client, minutes)` (in Python and C: `press_order`).
