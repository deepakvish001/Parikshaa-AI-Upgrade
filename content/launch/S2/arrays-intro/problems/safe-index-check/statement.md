Sunrise Hostel in Pune has a row of `n` lockers. The lockers are numbered from `0` to `n - 1`, starting at the door. The warden keeps some pocket money for each student in a locker, in rupees.

The hostel has a new keypad. A student types a locker number `k`, and the screen shows the money in that locker. But students make typing mistakes. Sometimes they type a **negative number**, and sometimes a number that is **too big**. There is no locker with that number, and the screen must not crash.

**For each locker number typed, print the money in that locker, or print `INVALID` if that locker does not exist.**

You get the `n` amounts in locker order, then `q` locker numbers. Store the amounts in an array and write one function:

- `isValidIndex(a, k)` returns true if `k` is the index of a real box of the array `a`, and false if it is not.

The program prints `a[k]` only when your function says yes. A locker can hold 0 rupees: then print `0`, because the locker exists. The same locker number can be typed more than once.
