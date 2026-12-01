Worked examples 1 to 4 sit in the sections on `sort`, lambdas, comparators and stable sort. The 5th puts the traps and the safe habits into 1 program.

**Worked example 5: test a comparator, see the overflow, and pack 2 keys into 1 number.**

1. **The self test.** `lessThan(5, 5)` is false, as it must be. `lessOrEqual(5, 5)` is true: 5 would come before 5, so `<=` is broken before any sort runs.
2. **The overflow.** For a = 2000000000 and b = −2000000000 the exact difference is 4000000000. As an `int` it wraps to −294967296, a negative number, so `a - b` claims a < b. `Integer.compare(a, b)` gives 1: a is larger. In C++ the subtraction itself would be undefined, so the program works in `long long`.
3. **Packing.** Each value and its index go into 1 number: `value · 1000000 + index`. The values fit, and the index is below 1000000, so sorting the numbers sorts by value and breaks ties by index. That is a stable result from a plain sort of primitives. The keys are shuffled first and the output does not change: a good sort result never depends on the input order.

> **Note:** Packing needs a bound check. If values go up to 10^9 and indices up to 10^6, then `value · 1000000 + index` reaches about 10^15, far below the `long` limit of about 9.2 · 10^18. Negative values need an offset first, for example `value + 10^9`.
