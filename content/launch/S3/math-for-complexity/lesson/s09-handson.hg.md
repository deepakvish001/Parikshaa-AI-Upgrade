**Kaam: harmonic loop gino.** Ek integer n (1 ≤ n ≤ 10^6) padho. Print karo ki is code me andar ka step kitni baar chalta hai:

```
for i = 1 to n:
    for j = i, 2i, 3i, ... while j <= n:
        one step
```

n = 6 ke liye: i = 1 se 6 steps, i = 2 se 3, i = 3 se 2, aur i = 4, 5, 6 me har ek se 1, to jawab 6 + 3 + 2 + 1 + 1 + 1 = 14.

Tum double loop hi chala sakte ho (ye O(n log n) hai, kaafi tez), ya dekho ki kisi i ke liye andar ka loop theek ⌊n / i⌋ baar chalta hai aur ek hi loop me unhe jod do. Kaam C++ ya Java me karo (ya dono me); tests same hain. n = 10^6 ka jawab 10^7 se upar hai, to `int` me aa jaata hai, phir bhi 64 bit lo: achhi aadat hai.
