Let's walk the constraint table for 1 value, n = 2 · 10^5. The program checks the rows from the smallest limit up. The first row whose limit is at least n gives the slowest complexity that still fits. Each frame shows 1 check and the lines printed so far.

n is bigger than 11, 25, 500 and 5000, so the first 4 checks say no. At `row = 4`, the row for 10^6, 200000 ≤ 1000000, so the answer is O(n log n). The loop stops there with `break`. There is no point checking the rows after it, because they only allow faster algorithms.

Try it in your head. With n = 18, `row = 1` answers: O(2^n). With n = 10^12, `row = 6` answers: O(log n) or O(1).
