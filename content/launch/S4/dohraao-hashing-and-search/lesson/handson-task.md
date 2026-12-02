A coaching centre in Kota marks each day of a student's attendance as `P` (present) or `A` (absent). For a report, the counsellor looks at stretches of consecutive days. **Print how many stretches of consecutive days have exactly k absent days.** 2 stretches are different when they start or end on a different day.

The first line has `n` and `k` (1 ≤ n ≤ 2·10^5, 0 ≤ k ≤ n). The second line is the string of `n` characters, each `P` or `A`. Print 1 number. If no stretch has exactly k absent days, print 0.

For `n = 5`, `k = 0` and `PPAPP`, the stretches with no absence are inside `PP` on the left (3 of them) and `PP` on the right (3 more), so print 6. For `n = 8`, `k = 2` and `PAPPAPAP`, print 10.

The brute force tries every start and end: O(n²), too slow for 2·10^5. The answer can reach about 2·10^10, so it needs 64 bits. The starter reads the input and prints `cnt`; fill in the counting.
