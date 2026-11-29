3 more programs, each in C++ and Java. Each one counts its own steps, so you can check the Big-O against a real number instead of trusting it.

**Worked example 3: loops that grow by multiplying.** For n = 10^3, 10^6 and 10^9 the program runs a doubling loop, a halving loop and a square-root loop (`i · i ≤ n`). The doubling and halving loops take 10, 20 and 30 steps: n grew 10^6 times, the steps only went up by 20. The square-root loop takes 31, 1000 and 31622 steps.

**Worked example 4: n log n from 2 different shapes.** For n = 1024 and n = 1048576 (that is 2^10 and 2^20) the program counts an outer loop of n with a doubling inner loop, and the loop over multiples. The first gives exactly n · log₂ n: 10240 and 20971520. The multiples loop gives 7262 and 14698342, a bit less, because it is about n ln n and ln n ≈ 0.69 · log₂ n. Both are O(n log n): about 2 · 10^7 steps for n ≈ 10^6, which runs in well under 1 second.

**Worked example 5: exponential and factorial.** A recursion that decides "skip or take" for each of n items makes 2^(n + 1) − 1 calls: 2047 for n = 10 and 2097151 for n = 20. Add 1 item and the work doubles. A recursion that tries every order of n items reaches n! orders: 120 for n = 5, 40320 for n = 8 and 3628800 for n = 10. At n = 13 that would already be over 6 · 10^9, too slow. These counts are why constraints like n ≤ 20 are a strong hint.
