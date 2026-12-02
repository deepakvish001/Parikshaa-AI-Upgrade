A hash table is an array of **buckets**. To store a key, it computes `hash(key)`, takes the bucket `hash(key) % B` (B is the number of buckets), and puts the key in that bucket's list. A lookup goes to the same bucket and compares the key with each key in the list. When the keys are spread out, each list holds 1 or 2 keys, and a lookup is O(1). When n keys share 1 bucket, every lookup walks n keys, and n operations cost O(n²).

So the worst case depends on 2 things: the hash function and B. In g++ (libstdc++), both are easy to predict:

- `std::hash<long long>` returns **the number itself**. So the bucket of key k is just `k % B`.
- B is a **prime from a fixed list**. When the map grows, it jumps to the next prime. On this machine (g++ 13.3, `-O2`), inserting keys 1 by 1 gave these bucket counts: 13, 29, 59, 127, 257, 541, 1109, 2357, 5087, 10273, 20753, 42043, 85229, 172933, 351061. From the 85230th key up to 172933 keys, B is 172933.

Now take keys that are all multiples of 172933: 172933, 2 · 172933, 3 · 172933, and so on. While B is smaller, they spread out. When the 85230th key arrives, the map rehashes to B = 172933, and every key k has `k % 172933 = 0`. All of them land in bucket 0. From then on, each insert and each lookup compares with every key already there.

**Worked example 1** measures this. It inserts 85500 multiples of 172933 into a plain `unordered_map`, then looks up 1000 keys that are missing but fall into the same bucket. It does the same with a splitmix64 hash (the next section). The printed lines are facts that do not change from run to run: B, the size of the fullest bucket, and the number of key compares. The times go to the error stream, because they change. Here they were about 420 ms for the plain map and about 8 ms for splitmix64. Inserting 10^5 such keys into the plain map took about 5 seconds on its own: after the rehash, about 14770 inserts each compare with about 90000 keys, about 1.3 · 10^9 compares.

The Java program cannot look inside a C++ map, so it redoes the same bucket math, `k % 172933`, and prints the same facts. Then it times its own `HashMap<Long, Integer>` on the same keys: about 22 ms here. Section 4 explains why Java's map does not fall into this trap.

> **Note:** These are facts about libstdc++, the library behind g++, measured on this machine. Another compiler, library version or judge can use other primes. The idea stays: a hash that is the key itself, with a bucket count anyone can look up, can be attacked.
