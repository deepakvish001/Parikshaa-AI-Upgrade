The prefix sums chapter used a prefix XOR: `px[i] = a[1] ^ a[2] ^ ... ^ a[i]`, with `px[0] = 0`. Because XOR undoes itself, the XOR of a stretch is `px[r] ^ px[l - 1]`. The XOR before l appears in both and cancels. This section adds 2 things: a formula for the XOR of 1 to n, and a way of seeing stretches that turns many stretch problems into pair problems.

**The XOR of 1 to n.** Write f(n) = 1 ^ 2 ^ ... ^ n, with f(0) = 0. The values follow a pattern with period 4:

| n mod 4 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| f(n) | n | 1 | n + 1 | 0 |

Why? Look at 2 neighbours 2k and 2k + 1. They differ only at bit 0, so their XOR is 1. The numbers 0 to 3 are 2 such pairs, so `0 ^ 1 ^ 2 ^ 3` = 1 ^ 1 = 0. The same holds for every block of 4 that starts at a multiple of 4. So if n mod 4 = 3, the numbers 0 to n are whole blocks and f(n) = 0. Each other case is a few steps past the last whole block. For n mod 4 = 0, it is just n. For 1, it is n ^ (n − 1) = 1. For 2, it is 1 ^ n = n + 1, because n is even and has a 0 at bit 0.

Then the XOR of a run l, l + 1, ..., r is `f(r) ^ f(l - 1)`, the same prefix idea with f in place of a table. It works for r up to 10^18 in O(1), as long as you use `long long` or `long`.

**A stretch is a pair of prefixes.** For n values there are n + 1 prefixes, px[0] to px[n]. The stretch from l to r matches the pair of prefix indices (l − 1, r), and its XOR is `px[l - 1] ^ px[r]`. So:

- **"A stretch with XOR 0"** is 2 equal prefix values.
- **"The number of stretches with XOR k"** is the number of pairs of prefixes with `px[i] ^ px[j] = k`. Walk r from left to right, keep a map from each prefix value to how often it was seen, and add `seen[px[r] ^ k]` before you store px[r]. Start with `seen[0] = 1` for the empty prefix. This is the map method of the prefix sums with hashmap chapter, with `^` in place of `-`.
- **"The longest stretch with XOR 0"** keeps the first index of each prefix value instead of a count. The longest stretch that ends at r starts just after the earliest equal prefix.

The pair view also tells you how many stretches there are: n(n + 1) / 2, the number of pairs of n + 1 prefixes. For n = 2 · 10^5 that is about 2 · 10^10, so a loop over all stretches is out of the question, and a map or a per-bit count is the way.

Worked example 3 prints f(n) for n = 0 to 11 and checks it against a loop. It also gives f(10^18) = 10^18, since 10^18 is a multiple of 4. Then it takes 9 ticket codes, `5 3 6 2 7 1 4 2 6`, and finds the longest stretch with XOR 0. The prefix values are 0, 5, 6, 0, 2, 5, 4, 0, 2 and 4. The value 0 is first seen at index 0 and seen again at index 7, so positions 1 to 7 form a stretch of length 7 with XOR 0. An O(n^2) loop over all stretches agrees.

In C++, a `map` is safe. An `unordered_map` is faster on average, but hackers can build inputs that slow it down badly. In Java, a `HashMap<Integer, Integer>` is fine for a few times 10^5 entries.
