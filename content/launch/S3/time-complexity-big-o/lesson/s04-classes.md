A few Big-O classes cover nearly every program you will write. Here they are from fastest to slowest, with the steps at n = 10^6 (or a small n for the last 2).

| Class | Name | Typical code | Steps |
|---|---|---|---|
| O(1) | constant | read `a[i]`, use the formula n(n + 1)/2 | 1 |
| O(log n) | logarithmic | binary search, a halving loop | about 20 |
| O(√n) | square root | try divisors up to √n | 1000 |
| O(n) | linear | one pass over the array | 10^6 |
| O(n log n) | n log n | sorting, a loop over multiples | about 2 · 10^7 |
| O(n²) | quadratic | check every pair | 10^12 |
| O(2^n) | exponential | try every subset | about 10^6 for n = 20 |
| O(n!) | factorial | try every order | about 3.6 · 10^6 for n = 10 |

Read the table top to bottom: **1 < log n < √n < n < n log n < n² < 2^n < n!** for large n. The jump from n log n to n² is the one that decides most contest problems: at n = 10^6 it is the difference between a fraction of a second and hours. The last 2 rows grow so fast that they only work for tiny n, about 25 for 2^n and about 11 for n!.

**Best, worst and average case.** The same code can do different amounts of work on different inputs of the same size. Take a linear search for x in an array of n numbers. If x is the first element, it takes 1 comparison: that is the **best case**. If x is not there at all, it takes n comparisons: the **worst case**. If x is present at a random place, it takes about n/2 on average: the **average case**. When people say "linear search is O(n)", they mean the worst case. That is the one that matters to you, because the judge will always have a test that hits it.
