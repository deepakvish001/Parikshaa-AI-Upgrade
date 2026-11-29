**"10^8 is a hard limit."** It is a rough guide. 2 · 10^8 very simple steps can pass in 1 second in C++, while 3 · 10^7 `map` operations may not.

**"n ≤ 10^5 means I need O(n)."** No. The table gives the slowest complexity that still passes. O(n log n) is fine there, and so is anything faster. Do not spend an hour hunting for O(n) when sorting is enough.

**"The limits are per test case."** When the statement says the sum of n is at most 2 · 10^5, your total work is bounded by that sum. When it does not say so, t tests of size n each cost t times as much. And work that does not depend on n, like clearing a full array, is paid t times either way.

**"Only the time limit matters."** A 10^4 × 10^4 table of `int` is 400 MB. It fails with Memory Limit Exceeded even if the time is fine.

**"TLE means I need fast I/O."** Sometimes. More often it means the complexity class is wrong. Count the hot loop at the largest n first.

**"Java gets 2× the time, so a slow Java solution is OK."** Only on judges that give 2×. On Codeforces and at ICPC the same code can fail.
