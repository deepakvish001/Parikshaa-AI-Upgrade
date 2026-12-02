A kabaddi coach lines up n players with jersey numbers 1 to n, each number once. A **drop** is a place where a jersey number is bigger than the very next one. The line 1 2 5 4 3 has 2 drops: 5 before 4, and 4 before 3. The coach wants exactly k drops.

**For each query, print the smallest such line in dictionary order, or -1 if no line has exactly k drops.**

Dictionary order compares 2 lines at the first place where they differ, and the smaller number there wins. This rule fixes 1 line, so there is exactly 1 right output, and the tests compare it exactly.

The input is t on the first line, then t lines with 2 numbers n and k each. 1 ≤ t ≤ 10^4, 1 ≤ n ≤ 10^5, 0 ≤ k ≤ 10^9, and the n of all queries add up to at most 10^5. Print 1 line per query: the n numbers separated by spaces, or -1.

For n = 5 and k = 2 the answer is 1 2 5 4 3. For n = 4 and k = 0 it is 1 2 3 4, and for n = 3 and k = 3 it is -1.

Use the steps of this chapter. First the count: n numbers have only n − 1 neighbour pairs, so when is the answer -1? Then the pieces: a sorted prefix keeps the line small, and a reversed tail of k + 1 numbers makes exactly k drops. Convince yourself that no smaller line works. Before you submit, write a brute force under `#ifdef LOCAL` that tries every permutation for n ≤ 7 and compares its first line with exactly k drops with yours, for every k. The starter reads the input and prints -1 for every query; replace that line. Print with `'\n'` and 1 string, not `endl`: a test can have 30000 numbers.
