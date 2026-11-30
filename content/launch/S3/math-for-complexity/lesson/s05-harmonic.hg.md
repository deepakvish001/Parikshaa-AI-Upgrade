Kuch loops n² jaise dikhte hain par bahut tez hote hain. Sabse mashhoor:

```
for i = 1 to n:
    for j = i, 2i, 3i, ... while j <= n:
        do one step
```

i = 1 par andar ka loop n baar chalta hai, i = 2 par n/2 baar, i = 3 par lagbhag n/3 baar, aur aage. Kul hai

**n/1 + n/2 + n/3 + … + n/n = n · (1 + 1/2 + 1/3 + … + 1/n).**

Bracket wala hissa **harmonic jod** hai, aur ye bahut dheere badhta hai: ye lagbhag **ln n** hai, natural log (ln n ≈ 0.69 · log₂ n). n = 10^6 ke liye ln n ≈ 13.8, to loop lagbhag 1.4 · 10^7 steps karta hai, 10^12 nahi.

ln n hi kyun? Terms ko group karo: 1/2 zyada se zyada 1; 1/3 + 1/4 zyada se zyada 1; 1/5 se 1/8 tak zyada se zyada 1; double hote size wala har group zyada se zyada 1 jodta hai, aur lagbhag log₂ n groups hain. To jod zyada se zyada lagbhag log₂ n hai, jo ln n jaisi hi growth hai.

To yaad rakho: **multiples par chalne wala loop O(n log n) hai.** Ye sieve (har prime ke multiples mark karna), divisors ginne aur kai contest tricks me dikhega.
