Worked examples 1 to 3 are in the sections on the formula, the prefix family and balance. The 4th is about the bug that fails the most correct-looking solutions: **overflow**.

An `int` in C++ and Java holds values up to 2^31 - 1, a little above 2 · 10^9. Contest values are often as large as 10^9. So 3 such values already pass the limit. A prefix sum over 10^5 such values can reach 10^14.

**Worked example 4** reads 5 values, most of them 10^9, and 3 queries. It keeps 2 prefix arrays side by side: a 32-bit one (the bug) and a 64-bit one (the fix).

| Query | True sum | 32-bit answer | 64-bit answer |
|---|---|---|---|
| 1 3 | 2999999999 | -1294967297 | 2999999999 |
| 2 5 | 3000000006 | -1294967290 | 3000000006 |
| 4 4 | 7 | 7 | 7 |

Look at the last row. The 32-bit answer is right for the short range, because the wrapped values cancel out in the subtraction. That is why a buggy solution can pass the samples and then fail on a hidden test. Never trust a 32-bit prefix just because a few answers look fine.

The fix is 1 word: `long long` in C++, `long` in Java. Make the prefix array 64-bit, even when each input value fits in an `int`. A 64-bit number holds values up to about 9.2 · 10^18, far above any sum here.

> **Note:** In C++, an `int` overflow is undefined behaviour: the compiler may do anything. The program below shows the wrap safely by adding through `unsigned`. In Java, an `int` always wraps silently, with no error.
