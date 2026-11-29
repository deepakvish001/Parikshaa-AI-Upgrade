On 2 objects, `==` asks "are these the **same object**?", not "do they hold the same value?". `Integer` is an object, so:

```java
Integer a = 127, b = 127;
System.out.println(a == b);       // true: both come from the cache
Integer c = 1000, d = 1000;
System.out.println(c == d);       // false: 2 different objects
System.out.println(c.equals(d));  // true: same value
System.out.println(c == 1000);    // true: c is unboxed, 2 ints are compared
```

**Why 127 and 1000 differ.** `Integer.valueOf`, which autoboxing calls, keeps a **cache** of ready `Integer` objects for -128 to 127. Every boxing of 127 returns the same cached object, so `==` happens to be true. 1000 is outside the cache, so each boxing makes a new object, and `==` is false. The Java rules require the cache to cover at least -128 to 127, and that is the default. A JVM option can raise the top end, which is 1 more reason never to rely on `==`.

`Long`, `Short` and `Byte` cache the same range, `Character` caches 0 to 127, and `Double` and `Float` cache nothing. `new Integer(5)` always made a fresh object; it has been **deprecated** since Java 9, so use `Integer.valueOf` or plain boxing.

**Why it is dangerous.** Sample tests use small numbers, the cache makes `==` look right, and you submit. A hidden test with scores like 1000 then fails. The fixes:

- `a.equals(b)` for 2 wrappers (`null.equals(...)` still throws);
- `a.intValue() == b.intValue()`, or `Integer.compare(a, b) == 0`;
- best: keep values as `int` where you can.

Also, `equals` checks the type: `Long.valueOf(5).equals(5)` is false, because 5 boxes to an `Integer`.

**Worked example 2: equal neighbours and a word count.** The list 1000, 1000, 7, 7, 1000, 300 has 2 equal neighbour pairs. Java counts them with `equals`; with `==` it prints 1, because the 2 copies of 1000 are different objects while the 2 copies of 7 share a cached one. Then a word count: C++ `cnt[w]++` starts a missing key at 0, and Java uses `getOrDefault`, so the lookup of "pink" prints 0 instead of crashing.
