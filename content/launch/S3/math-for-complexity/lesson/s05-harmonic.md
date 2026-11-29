Some loops look like n² but are much faster. The classic one:

```
for i = 1 to n:
    for j = i, 2i, 3i, ... while j <= n:
        do one step
```

For i = 1 the inner loop runs n times, for i = 2 it runs n/2 times, for i = 3 about n/3 times, and so on. The total is

**n/1 + n/2 + n/3 + … + n/n = n · (1 + 1/2 + 1/3 + … + 1/n).**

The bracket is the **harmonic sum**, and it grows very slowly: it is about **ln n**, the natural log (ln n ≈ 0.69 · log₂ n). For n = 10^6, ln n ≈ 13.8, so the loop does about 1.4 · 10^7 steps, not 10^12.

Why ln n? Group the terms: 1/2 is at most 1; 1/3 + 1/4 is at most 1; 1/5 to 1/8 is at most 1; each group of doubling size adds at most 1, and there are about log₂ n groups. So the sum is at most about log₂ n, which is the same growth as ln n.

So remember: **a loop over multiples is O(n log n).** You will see it in sieves (marking multiples of each prime), in divisor counting, and in many contest tricks.
