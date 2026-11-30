**Task: count the harmonic loop.** Read one integer n (1 ≤ n ≤ 10^6). Print how many times the inner step runs in

```
for i = 1 to n:
    for j = i, 2i, 3i, ... while j <= n:
        one step
```

For n = 6: i = 1 gives 6 steps, i = 2 gives 3, i = 3 gives 2, and i = 4, 5, 6 give 1 each, so the answer is 6 + 3 + 2 + 1 + 1 + 1 = 14.

You can run the double loop itself (it is O(n log n), fast enough), or notice that the inner loop for a given i runs exactly ⌊n / i⌋ times and add those up in one loop. Do the task in C++ or in Java (or both); the tests are the same. The answer for n = 10^6 is above 10^7, so it fits in `int`, but use 64 bits anyway: it is a good habit.
