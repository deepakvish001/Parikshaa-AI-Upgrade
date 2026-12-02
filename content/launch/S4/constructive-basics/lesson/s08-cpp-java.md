The ideas are the same in both languages. 4 things differ.

| topic | C++ | Java |
|---|---|---|
| checks that run only at home | `#ifdef LOCAL ... #endif`, compile with `-DLOCAL` | `assert selfTest();`, run with `java -ea Main` |
| `assert` on the judge | on unless `NDEBUG` is defined: a failing assert crashes the run | off unless `-ea` is given: it is skipped |
| printing a long answer | build a `string` or use `'\n'`, never `endl` per number | 1 `StringBuilder` (or a `PrintWriter`), printed once |
| messages for yourself | `cerr`, kept apart from the answer | `System.err` |

**`assert` is not the same in both.** In C++, an `assert` you left outside `#ifdef LOCAL` still runs on the judge. If it fails, the run crashes with a runtime error. If it calls a slow self-test, it eats your time limit. In Java the opposite trap waits: you run `java Main`, the asserts are skipped, and you believe the self-test passed. Always check that the "all ok" line was really printed.

**Output size.** Constructions print a lot: 2 · 10^5 numbers in 1 test is common. In C++, `endl` flushes the output every time and can cost seconds; `'\n'` does not. In Java, `System.out.println` per number is slow. Append to a `StringBuilder` and print once at the end, as every program in this lesson does.

**64-bit values.** The sums in a construction grow fast: 10^5 values near 10^9 sum to 10^14. Use `long long` in C++ and `long` in Java for sums, and for the sum or product inside the checker. Example 2 does this for its x and s near 10^12, and example 1 stops the product early, as soon as it passes the sum.

**Places from 1.** Statements number places from 1, and both languages store from 0. So the check for p[i] ≠ i compares `a[i]` with `i + 1`, as `okShifted` does. Keep that shift in 1 place, the checker, so the bug cannot hide in 3.
