**"log n is big, so O(n log n) is much slower than O(n)."** No. For any n that fits in memory, log₂ n is at most about 30. An n log n solution is usually just 20 to 30 times the work of a linear one, and both are fine for n = 10^6.

**"A loop inside a loop is always n²."** Not always. If the inner loop runs over multiples (n/i times), the total is n ln n. If the inner loop halves something, it is n log n. Count the real total, do not just count the loops.

**"`long long x = 1 << 40;` is fine because x is 64-bit."** No. The right side is computed first, as an `int`. Write `1LL << 40`.

**"n(n + 1)/2 is about n², so the formula is slow."** The formula is 1 step. It is the *value* that is about n²/2, which is why it needs 64 bits. Do not mix up how big a number is with how long it takes to compute.

**"`(int)log2(n)` gives the exact log."** Only for small n. Near large powers of two the `double` rounds and the answer is off by 1. Use the integer versions from the table above.

**"2^n is fine because n is only 60."** 2^60 ≈ 10^18 steps would take about 300 years. Exponential is only fine for n up to about 25.
