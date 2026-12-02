Many problems need a key made of 2 or more numbers: a point (x, y), a ticket (coach, seat), a segment. The key must be **1 to 1**: 2 different tuples must never get the same key. 4 ways that work:

- **Pack into 64 bits:** key = x · W + y, where W is bigger than any y. If 0 ≤ y < W, the pair can be read back from the key (x = key / W, y = key % W), so no 2 pairs share it. Check the size: with x and y up to 10^9 and W = 10^9 + 1, the key is at most about 10^18, below the `long long` limit of about 9.2 · 10^18. Negative values first get an offset: use x + 10^9 and y + 10^9, which are from 0 to 2 · 10^9, with W = 2 · 10^9 + 1. The largest key is then about 4 · 10^18, still inside 64 bits.
- **Text with a separator:** `x + "," + y`. Slower (a new string per key), but simple and safe for any number of parts.
- **A pair with its own hash in C++,** or `map<pair<int,int>, int>`, which needs no hash at all.
- **A record in Java:** `record P(int x, int y) {}` gets `equals` and `hashCode` for free. Avoid `List<Integer>` as a key: it is correct but slow.

**Worked example 2** tries 6 recipes on 6 (coach, seat) tickets and reports the first clash. `c + s` maps (1,12) and (11,2) to 13. `c * 100 + s` breaks as soon as a seat passes 99: (1,105) and (2,5) both give 205. Text without a separator glues "1" and "12" into "112", and "11" and "2" into "112" too. `c + "," + s`, the 64-bit `c * 1000003 + s` and a pair with its own hash all keep 6 distinct keys.

Watch the type, too. The largest key in example 2 is 40000120007, which does not fit in an `int`. In Java, `c * 1000003 + s` with `int` c overflows silently; write `(long) c * 1000003 + s`. In C++, write `(long long)c * 1000003 + s` or `1LL * c * 1000003 + s`. The cast must come before the multiplication, not after it.

When a key has a direction that does not matter, such as a segment whose 2 ends can come in either order, **normalise** first: put the smaller end first, then build the key.
