Many questions ask: **how many pairs i < j share something?** Equal values, the same remainder, the same signature. Checking every pair is O(n²). The fix is the complement pattern again, where the partner is simply "an earlier item with the same key":

```text
cnt = empty map
for each item x, left to right:
    k = key(x)
    pairs += cnt[k]      # x pairs with every earlier item that has key k
    cnt[k] += 1          # then x waits for later partners
```

Why is each pair (i, j) counted exactly once? It is counted at j, when i is already in the map. It is not counted at i, because j is not in the map yet. And x is added only after its own lookup, so it never pairs with itself. That is the rule **count first, then add**.

There is a second way to get the same total. If a key appears c times, it gives c·(c − 1)/2 pairs: choose 2 of the c items. Add that up over all keys. Both ways agree. The one-pass form is easier to change, for example to "pairs with j − i ≤ w" or to a key that depends on position.

**The answer can be huge.** 10^5 equal keys give 10^5·(10^5 − 1)/2 = 4999950000 pairs. That is more than 2147483647, the largest `int`. Keep the pair count in `long long` in C++ and `long` in Java. Also do the multiplication in 64 bits: with `int c`, the product `c * (c - 1)` overflows before it is stored in a `long long`.

**Worked example 3.** A kirana shop in Patna writes down the change in its cash box each day: `7 -3 12 4 -8 9 5 -1`. Which pairs of days differ by a multiple of k = 5? 2 values differ by a multiple of k exactly when they have the same remainder mod k, so the key is the remainder.

But in C++ and Java, `-3 % 5` is `-3`, not 2. With the plain `x % k` key, 7 and -3 land in different groups, and the count comes out as 3 instead of 9. The safe key is `((x % k) + k) % k` in C++ and `Math.floorMod(x, k)` in Java. The program checks the 9 with the formula and with a brute force. Then it counts 4999950000 pairs over 100000 days that share 1 remainder.

> **Note:** "Pairs i < j" and "ordered pairs (i, j) with i ≠ j" differ by a factor of 2. Read which one the question wants before you code.
