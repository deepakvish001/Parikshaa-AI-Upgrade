These traps come back in every chapter of this module. The program below shows the safe form of 3 of them.

**C++:**

- **Prefix sums in `long long`.** 200000 values of 10^9 add up to 200000000000000. A 32-bit prefix prints 552894464. Write `1000000000LL` too: `int * int` overflows before it is stored.
- **`size()` is unsigned.** For a `v` of 3 values and k = 5, `v.size() - k` is not -2. It wraps to 18446744073709551614, and the loop reads far past the end. Write `i + k <= (int)v.size()`.
- **The order in an in-place swap.** With a write pointer `w`, first `swap(a[w], a[i])`, then `w++`. Move `w` first and the value lands 1 slot too far, so a 0 stays in front.
- **Kadane's `best` starts at `a[0]`**, not at 0, when all values may be negative.

**Java:**

- **Prefix sums in `long`.** `long[] pre`, and `1000000000L` on the constant.
- **`HashMap<Integer, Integer>` in a window is slow.** Every `get` and `put` boxes an `int` into an `Integer` object. When values are small, say 1 to 10^5, use `int[] cnt = new int[100001]`.
- **`int[]` vs `Integer[]`.** An `Integer[]` holds objects: it is slower, its default is `null`, and `==` on 2 `Integer` values compares references, which fails above 127. Keep `int[]` for data.
- **The swap needs a temporary.** `int t = a[w]; a[w] = a[i]; a[i] = t;` in exactly that order.

> **Note:** Java has no unsigned `size()`, so trap 2 cannot happen there. But `i + k <= n` is the safe form in both languages, so use it everywhere.
