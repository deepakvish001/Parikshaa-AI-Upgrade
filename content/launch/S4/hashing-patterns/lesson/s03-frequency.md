A **frequency map** stores how many times each value appeared. 1 pass over the input builds it. In C++ write `freq[x]++`, because a new key starts at 0. In Java write `freq.merge(x, 1, Integer::sum)`.

After that pass, many questions need only 1 walk over the map, and the map has at most n keys:

| question | what to read from the map |
|---|---|
| how many different values? | `freq.size()` |
| values seen exactly once | keys with count 1 |
| repeated values | keys with count 2 or more |
| the most frequent value | the key with the biggest count, with a tie rule |
| a majority, more than half | the top count c, if 2·c > n |

You can even keep the top value **during** the counting pass. The new count of x is known right after the increment: `int c = ++freq[x];` in C++, and `int c = freq.merge(x, 1, Integer::sum);` in Java, because `merge` returns the new value. If c beats the best count, or ties it with a smaller x, then x becomes the top.

**Worked example 2.** A college canteen in Chennai logs a 12-digit card number for each lunch. Such numbers are far too big to be array indexes, so we use `unordered_map<long long, int>` with `reserve`, and `HashMap<Long, Integer>` in Java.

- On Monday, 7 lunches. Card 900000000017 comes 4 times. 2·4 = 8 > 7, so it is a majority. 3 cards are distinct, and 1 card came only once.
- On Tuesday, 7 lunches again. 3 cards come 2 times each. The tie rule picks the smallest number, 100000000123. 2·2 = 4 is not more than 7, so there is no majority.

The list of repeated cards is sorted before printing. A hash map walks its keys in no fixed order, and that order can change between runs, compilers and Java versions. Never print straight from an `unordered_map` or a `HashMap` when the answer must be in order.

> **Note:** A majority means **more than half**: 2·c > n. Exactly half is not a majority. Compare `2LL * c > n` in C++ or `2L * c > n` in Java, so nothing overflows and nothing is rounded by `n / 2`.
