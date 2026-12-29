**For each typed number `k`, print the money in locker `k`, or `INVALID` if that locker does not exist.**

`n` lockers are numbered `0` to `n - 1`. A typed number can be **negative** or **too big**, and the program must not crash. You get the `n` amounts in order, then `q` locker numbers.

Store the amounts in an array and write `isValidIndex(a, k)`, which returns true if `k` is the index of a real box of `a`, and false if not. The program prints `a[k]` only when it returns true.

A locker can hold 0 rupees: then print `0`, because it exists. A number can be typed more than once.
