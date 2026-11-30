On sports day our school runs one long relay. There are `n` runners, numbered `1` to `n`. Runner `i` runs `v[i]` km and then hands the baton to runner `next[i]`. If `next[i]` is `0`, runner `i` is the last one: the race ends with him.

The race always starts with runner `1`. Some runners may never get the baton: they are not on the chain. The batons never go round in a loop, so the race always ends.

**Print the total kms of the chain that starts at runner 1**, the last runner included.

Write a recursive function `relayTotal(i)` (in Python and C: `relay_total`) that returns the total kms from runner `i` to the end of the race:

- the base case is `i = 0`: there is no runner 0, the race has ended, and nothing is left;
- otherwise the answer is `v[i] + relayTotal(next[i])`.

The chain can hold all `10^5` runners, so the recursion can be `100001` calls deep. That is deeper than many setups allow by default:

- **C++**: `10^5` small frames fit in the usual 8 MB stack.
- **Java**: run your work in a new thread with a big stack: `new Thread(null, () -> { ... }, "main", 1 << 27)`, then `start()` and `join()`. The starter already does this.
- **Python**: raise the limit with `sys.setrecursionlimit` and run in a thread made after `threading.stack_size(1 << 26)`. The starter already does this.
- **C and JavaScript**: a loop that walks the chain is the safe choice.

The total can reach `10^14`. Use a 64-bit number for it (`long long` in C++ and C, `long` in Java).
