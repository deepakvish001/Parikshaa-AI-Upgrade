Each of these helpers makes 1 pass, O(n):

| C++ | What it does |
|---|---|
| `accumulate(b, e, init)` | init plus every element |
| `count(b, e, x)`, `count_if(b, e, pred)` | how many equal x, or make `pred` true |
| `min_element`, `max_element` | iterator to the smallest or largest, the **first** one on ties |
| `fill(b, e, x)` | set every element to x |
| `iota(b, e, start)` | write start, start + 1, start + 2, and so on |
| `reverse(b, e)` | reverse in place |
| `unique(b, e)` | squeeze each run of equal **neighbours** to 1 copy; return the new end |
| `partial_sum(b, e, out)` | out[i] = a[0] + ... + a[i] |

**The `accumulate` trap.** The total has the type of `init`. With `0`, an `int`, 3 values of 1000000000 should give 3000000000, above `INT_MAX` = 2147483647. In C++ that overflow is undefined behaviour; with GCC you usually see −1294967296. Java's `int` wraps to the same −1294967296, silently. Write `0LL` in C++ and keep a `long` total in Java. With `double` values, use `0.0`, not `0`.

**The `unique` trap.** `unique` removes only equal values that sit **next to each other**, and it does not shrink the container; it returns the new end. The idiom is `sort`, then `v.erase(unique(v.begin(), v.end()), v.end())`. Without the sort, [4 1 6 1 6 3] has no equal neighbours, so all 6 values stay.

**Worked example 2: the helpers on small arrays.** On [4 1 6 1 6 3], `min_element` gives index 1, not 3, and `max_element` index 2, not 4. In Java a strict `<` or `>` in the loop keeps the first.
