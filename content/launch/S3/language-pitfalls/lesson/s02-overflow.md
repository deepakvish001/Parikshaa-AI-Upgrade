An `int` has 32 bits. It holds -2147483648 to 2147483647, about ±2.1 · 10^9. A `long long` in C++ and a `long` in Java have 64 bits: about ±9.2 · 10^18. Anything past the edge **overflows**.

In Java, `int` and `long` **wrap around**: past the top you land near the bottom, by a defined rule. In C++, signed overflow is UB. GCC on our machine usually wrapped too, but the optimiser may assume overflow never happens and remove a check you wrote.

The traps that bite most often:

- **The product is made in `int`, then widened.** In `long long l = a * b;` (or `long l = a * b;` in Java) with 2 `int`s, the multiply runs in `int`. Only the broken result is copied into 64 bits. Widen 1 side first: `1LL * a * b` or `(long) a * b`.
- **Right at the edge.** `int(1e9) * 2` is 2000000000. It still fits, only 147483647 below the top. `int(1e9) * 3` does not.
- **`accumulate` with `0`.** The start value sets the type of the sum, so `accumulate(v.begin(), v.end(), 0)` adds in `int`. Write `0LL`.
- **The middle of a range.** `(l + r) / 2` overflows when `l + r` passes the top. `l + (r - l) / 2` never forms the big sum.
- **`abs` of the smallest `int`.** +2147483648 does not exist in `int`, so `Math.abs(Integer.MIN_VALUE)` gives -2147483648 in Java, and `abs(INT_MIN)` is UB in C++.

The broken versions, for `a = b = 100000`, 3 values of 10^9, `l = 2000000000` and `r = 2100000000`:

```text
Java (OpenJDK 21, defined wrap-around):
long l = a * b: 1410065408
int sum: -1294967296
(lo + hi) / 2: -97483648
Math.abs(Integer.MIN_VALUE): -2147483648

C++ (GCC 13 -O2, x86-64, undefined behaviour):
long long l = a * b: 1410065408
accumulate(..., 0): -1294967296
(lo + hi) / 2: -97483648
abs(INT_MIN): -2147483648
```

The program below does the same work safely.

> **Note:** Compile with `-Wall -Wextra`. For `int(1e9) * 3` GCC said "integer overflow in expression of type 'int'". It cannot warn about overflow between variables, so the habit has to be yours: when 2 values can reach 10^5 or more, multiply in 64 bits.
