**Step 4** is to check, then learn. Passing the samples does not make a program correct.

1. **Run the samples.** If one fails, read the statement again before you touch the code.
2. **Run your edge cases** from step 2: n = 1, all equal, negatives, the largest values.
3. **Stress test** the fast version against the brute force on many small random inputs.
4. **Try the limits.** Run the largest input once and watch the time.
5. **Write down what you learnt:** the observation, and the bug you made.

A stress test has 3 parts: a **generator** that makes a small random input, the **brute** and the **fast** version run on it, and a **compare loop** that stops at the 1st mismatch and prints the input.

The program below stress-tests even-sum pairs. Its generator is a fixed-seed formula, so C++ and Java make the same inputs on every run. A small n keeps the brute instant, and values from -5 to 5 include negatives and 0 on purpose. This fast version is correct, so all 1000 tests match.

> **Note:** With practice the brute and the generator take 2 or 3 minutes to write. When a mismatch prints, the input is tiny, so you can trace it by hand.
