A comparator must describe a real order: a **strict weak ordering** in C++, the **general contract** of `compare` in Java. In plain words:

| Rule | C++ form | Java form |
|---|---|---|
| Nothing comes before itself | `cmp(a, a)` is `false` | `compare(a, a) == 0` |
| 2 items cannot both come first | `cmp(a, b)` and `cmp(b, a)` never both `true` | signs of `compare(a, b)` and `compare(b, a)` are opposite |
| Order passes along | `cmp(a, b)` and `cmp(b, c)` give `cmp(a, c)` | the same, with signs |
| Ties pass along | a ties b, b ties c → a ties c | the same |

**Trap 1: `<=` in C++.** `[](int a, int b) { return a <= b; }` says 5 comes before 5. That breaks rule 1, and the result is **undefined behaviour**. In practice, `sort` uses the comparator as a fence while it scans: with `<=` and many equal values, the scan can run past the end of the array. The program may crash, hang, or print a wrong order. Use `<` or `>`, never `<=` or `>=`.

**Trap 2: `a - b` in Java.** With a = 2 · 10^9 and b = −2 · 10^9 the true difference, 4 · 10^9, does not fit in an `int`. It wraps to a negative number, so the comparator says a < b. The sort then runs with a wrong order. In C++ the same subtraction is signed overflow: undefined behaviour. Write `Integer.compare(a, b)` (or `Long.compare`), which never overflows.

**Trap 3: an inconsistent comparator.** Random answers, `-1` for equal keys, or `<` on `double` values that can be NaN all break the rules. Java's TimSort spots some of this while merging and throws `IllegalArgumentException: Comparison method violates its general contract!`, often only on large inputs. C++ does not check; it is undefined behaviour again.

**Quick test for any comparator:** `cmp(x, x)` must be false (Java: 0) for every x, and swapping the 2 arguments must flip the answer, unless they tie.
