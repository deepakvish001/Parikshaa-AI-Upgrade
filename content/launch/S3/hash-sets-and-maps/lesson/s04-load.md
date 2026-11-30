The **load factor** is size ÷ buckets: the average number of keys per bucket. As it grows, chains get longer and O(1) slowly gets worse.

So a hash table has a **maximum load factor**. When the load passes it, the table **rehashes**: it makes a bigger bucket array, about 2 times the size, and moves every key, because `hash % buckets` changes with the bucket count.

The exact numbers are library details, not rules of hashing:

| Library | Starting buckets | Max load factor (default) | Grows to |
|---|---|---|---|
| Java `HashMap` | 16 | 0.75 | 2 times, a power of 2 |
| C++ `unordered_map` | set by the library | 1.0 | about 2 times; GCC picks a prime |

So a new Java `HashMap` grows from 16 to 32 buckets when the 13th key goes in, because 13 > 0.75 · 16. In C++, `max_load_factor()` reads or sets the limit.

**Is rehashing slow?** 1 rehash costs O(n), but after doubling, the next one needs as many new keys as the table holds. Over n inserts the moves add up to n + n/2 + n/4 + ... < 2n. So n inserts cost O(n): **amortised O(1)** per insert, as with `vector` and `ArrayList`.

**Worked example 3: count the moves.** The program grows the table when size > 3/4 of the buckets and counts every key a rehash moves. With doubling, the moves per key stay below 2. With a fixed step of 16 buckets they grow with n: about 4167 per key at n = 100000, O(n²) in total.

> **Note:** If you know the final size, reserve it: `m.reserve(n)` in C++, `new HashMap<>(2 * n)` in Java. Then no rehash happens on the way.
