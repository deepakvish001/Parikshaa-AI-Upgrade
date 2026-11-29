**Task: count the innermost statement.** Read one integer n (1 ≤ n ≤ 10^9). Print how many times `count++` runs in

```
for (i = 0; i < n; i++)
    for (j = i; j < n; j++)
        count++;
```

For n = 4: i = 0 gives 4 runs, i = 1 gives 3, i = 2 gives 2 and i = 3 gives 1, so the answer is 4 + 3 + 2 + 1 = 10.

The trap is the size of n. Running the loops for n = 10^9 means about 5 · 10^17 steps, which would take many years. So do not run them: count them. For each i the inner loop runs n − i times, and the sum is the formula from the last chapter.

The answer for n = 10^9 is 500000000500000000, far above the `int` limit, and even n · (n + 1) is about 10^18 before you divide. Use `long long` in C++ and `long` in Java for n and for the answer. A test with n = 65536 checks this: its answer, 2147516416, is just past 2^31 − 1. Do the task in C++ or in Java (or both); the tests are the same.
