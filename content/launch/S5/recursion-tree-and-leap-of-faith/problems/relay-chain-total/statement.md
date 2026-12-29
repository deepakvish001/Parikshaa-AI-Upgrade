`n` runners are numbered `1` to `n`. Runner `i` runs `v[i]` km and hands to runner `next[i]`; `0` means the race ends with `i`. The race starts with runner `1`, some runners may never get the baton, and there is no loop.

**Print the total kms of the chain that starts at runner 1**, the last runner included.

Write a recursive function `relayTotal(i)` (in Python and C: `relay_total`): for `i = 0` there is no runner 0, the race has ended, and nothing is left; otherwise `v[i] + relayTotal(next[i])`.

The chain can hold all `10^5` runners, so recursion can be `100001` calls deep:

- **C++**: fits in the usual 8 MB stack.
- **Java**: run in a new thread with a big stack: `new Thread(null, () -> { ... }, "main", 1 << 27)`, then `start()` and `join()`. The starter does this.
- **Python**: raise `sys.setrecursionlimit` and run in a thread made after `threading.stack_size(1 << 26)`. The starter does this.
- **C and JavaScript**: a loop along the chain is the safe choice.

The total can reach `10^14`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
