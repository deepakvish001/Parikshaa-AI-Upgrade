**Kaam: sabse andar ka statement gino.** Ek integer n (1 ≤ n ≤ 10^9) padho. Print karo ki is code me `count++` kitni baar chalta hai:

```
for (i = 0; i < n; i++)
    for (j = i; j < n; j++)
        count++;
```

n = 4 ke liye: i = 0 se 4 baar, i = 1 se 3, i = 2 se 2 aur i = 3 se 1, to jawab 4 + 3 + 2 + 1 = 10.

Jaal n ka size hai. n = 10^9 ke liye loops chalane ka matlab lagbhag 5 · 10^17 steps, jisme kai saal lagenge. To unhe chalao mat: gino. Har i ke liye andar ka loop n − i baar chalta hai, aur jod pichhle chapter ka formula hai.

n = 10^9 ka jawab 500000000500000000 hai, `int` ki seema se bahut upar, aur divide karne se pehle n · (n + 1) bhi lagbhag 10^18 hai. n aur jawab ke liye C++ me `long long` aur Java me `long` lo. n = 65536 wala test yahi jaanchta hai: uska jawab, 2147516416, 2^31 − 1 se thoda aage hai. Kaam C++ ya Java me karo (ya dono me); tests same hain.
