**The misconception: "it passed the samples, so it is right."** Every trap below passes small samples and fails a hidden test.

1. **`int` overflow.** Fix: `long long` / `long` for sums, products and pair counts.
2. **No reset between tests.** Fix: declare variables inside `solve()`.
3. **Slow I/O.** Fix: `'\n'` and fast I/O in C++; `FastReader` and `StringBuilder` in Java.
4. **Off by one.** Fix: run n = 1 and n = 2 by hand.
5. **Edge cases skipped.** Fix: test n = 1, all values equal and an empty answer.
6. **Negative `%`.** `-7 % 3` is −1 in both languages. Fix: `((a % m) + m) % m`.
7. **Early return before reading the whole test.** The next test reads from the wrong place. Fix: read the whole test, then decide.
8. **Comparator or tie rule.** Fix: read the tie rule twice; write `Integer.compare`, not `a - b`.
9. **A huge number read as `int`.** Fix: 64 bits up to about 9.2·10^18, a string beyond.
10. **Wrong output format.** "Yes" for "YES". Fix: copy the words from the sample output.
