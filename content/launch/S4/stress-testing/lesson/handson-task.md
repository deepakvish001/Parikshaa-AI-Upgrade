Your friend's fast solution for "count the pairs i < j with `a[i] + a[j] == k`" printed an answer for each of T tests. You do not trust it. Be the compare loop: write the brute, check every answer, and report.

**Print ALL MATCH if every claimed answer is right. Otherwise print 3 lines: the number of wrong answers, the first wrong one, and the wrong one with the smallest n.**

The input is T on the first line. Then each test takes 2 lines: n, k and the claimed answer c on the first, and the n values on the second. 1 ≤ T ≤ 200, 1 ≤ n ≤ 60, |a[i]| ≤ 2·10^9, |k| ≤ 4·10^9, 0 ≤ c ≤ 1770. Tests are numbered from 1.

The report has exactly this shape, where r is the right answer from your brute:

```text
mismatches: 2
first: test 1 (n = 3): right 3, claimed 1
smallest: test 3 (n = 2): right 1, claimed 0
```

If 2 wrong answers have the same smallest n, report the earlier test. A pair needs 2 different positions: i < j, so a value never pairs with itself.

For the tests (`1 1 1`, k = 2, claimed 1), (`1 4 2 3`, k = 5, claimed 2) and (`5 -5`, k = 0, claimed 0), the report is the 3 lines above: the first test has 3 pairs, not 1, and the third has 1 pair, not 0. When every claim is right, the only line is `ALL MATCH`.

Use the ideas of this lesson. The brute is 2 plain loops, written from the statement. Keep the sum `a[i] + a[j]` and k in 64 bits: 2 values of 2·10^9 add up to more than 2^31 - 1, and k itself does not fit in an `int`. The starter reads the input; fill in the brute and the report. There is a C++ and a Java version with the same tests.
