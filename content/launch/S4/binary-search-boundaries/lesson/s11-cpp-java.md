The template is the same in both languages. What each library gives you, and a few small traps, are not.

| need | C++ | Java |
|---|---|---|
| first value ≥ x | `lower_bound(b, e, x)`, an iterator | your own `firstTrue`, or `Collections.binarySearch` only without repeats |
| first value > x | `upper_bound(b, e, x)` | your own `firstTrue` with `a[i] > x` |
| both at once | `equal_range(b, e, x)`, a pair of iterators | 2 calls of your own loops |
| first true of any predicate | `partition_point(b, e, p)`, with p true first | your own loop with an `IntPredicate` or a `LongPredicate` |
| a search on values, not on an array | your own loop on `long long` | your own loop on `long` |
| minus and plus infinity | `LLONG_MIN`, `LLONG_MAX` | `Long.MIN_VALUE`, `Long.MAX_VALUE` |

**C++: iterators and the predicate's direction.** Every library call returns an iterator; subtract `a.begin()` to get an index, and compare with `a.end()` before you read `*it`. `partition_point` wants the true part **first**, which is the opposite of our "first true" picture. So write `[&](int v) { return v < x; }` for the first value ≥ x. A lambda with `[&]` sees the variables around it, as in worked example 1.

**Java: write it once.** `Arrays.binarySearch` returns any copy of x, so it cannot give first or last occurrence. Write `firstTrue(lo, hi, ok)` once with an `IntPredicate`, as worked example 1 does, and call it with a lambda like `i -> t[i] >= x`. A lambda can only read local variables that never change, so copy a loop variable into a new local first if the compiler complains.

**Java: `long` for big ranges.** Array indexes in Java are `int`, but a search on minutes or prices up to 10^18 needs `long lo`, `long hi`, `long mid` and `long ans`. A plain number like `1000000000000000000` needs an `L` at its end, or it does not compile. In C++, write `1000000000000000000LL`.

**Java: compare boxed values with `equals`.** If you keep values in a `List<Long>`, the test `list.get(i) == x` compares objects, and it works only for small values. Use `list.get(i).equals(x)`, or unbox into a `long` first. C++ has no such trap.
