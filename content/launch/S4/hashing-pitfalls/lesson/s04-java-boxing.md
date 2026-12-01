Java's collections hold objects. `HashMap<Integer, Integer>` cannot store the number 5; it stores an `Integer` object that holds 5. Turning an `int` into an `Integer` is **boxing**, and Java does it for you whenever you pass an `int` where an object is expected. That has 2 costs and 1 trap.

**Memory and time.** Each `Integer` or `Long` is an object of about 16 to 24 bytes, and each map entry is another object of about 32 to 48 bytes. 2 · 10^5 entries take several MB, and every `get` follows a few pointers. `HashMap<Long, Integer>` is fine up to a few 10^5 operations; for 10^7, use an array or sort a `long[]`.

**The Integer cache trap.** Boxing calls `Integer.valueOf(v)`. For v from −128 to 127 it returns 1 shared object from a cache; for any other v it makes a new object. `==` on 2 objects asks "is this the same object?", not "is this the same value?". So:

```java
Integer a = 127, b = 127;   // a == b is true: the same cached object
Integer c = 128, d = 128;   // c == d is false: 2 different objects
```

The bug hides well in counting code. `if (cntA.get(x) == cntB.get(x))` compares 2 `Integer` objects. On small tests every count is below 128, so it works. On a big test 2 counts of 500 are equal, `==` says false, and you get Wrong Answer. Compare with `.equals`, or unbox first: `int p = cntA.get(x);` or `cntA.get(x).intValue()`. Worked example 3 shows both results side by side.

**Why Java's HashMap does not blow up like g++.** 3 reasons. Its table size is a power of 2, not a prime. It mixes the hash before using it (`h ^ (h >>> 16)`), and `Long.hashCode` folds the 2 halves of the number together. And since Java 8, when 1 bucket gets more than 8 keys (in a table of at least 64), it turns that bucket's list into a balanced tree, so even a bad bucket costs O(log n) per lookup for keys that can be compared, such as `Integer`, `Long` and `String`. Hand-made `String` keys with equal `hashCode` (like "Aa" and "BB") still exist, and they cost the tree's O(log n) plus long string compares, but not O(n).

> **Note:** `HashMap<Integer, Integer>` is safe from the anti-hash slowdown but not from boxing. Its trap is `==` on values, and its cost is memory.
