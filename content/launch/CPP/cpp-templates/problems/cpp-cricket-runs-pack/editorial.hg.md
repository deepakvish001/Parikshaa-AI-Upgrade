## Samasya

**Kaunse do templates kitne bhi arguments ke scores jodte aur ginte hain?**

```text
Input       Output
3           79 1
3 20 55 4   0 0
0           40 1
2 50 -10    SEASON 119
```

Pehli row 20 + 55 + 4 = 79 hai, jisme ek score 50 ya zyada hai. Doosri mein koi score nahi. Teesri 40 hai aur uska 50 gina jaata hai. Season 79 + 0 + 40 hai.

## Samasya samjho

- Arguments ki ginti compile ke time fix hoti hai; program mein har row length ke liye ek call hai.
- Ek hi call ke arguments alag types ke ho sakte hain.
- Khaali call compile honi chahiye aur 0 deni chahiye.

> **Note:** fold ki start value sum ka type bhi tay karti hai.

## Hal tak pahuncho

### Example 1: fold kaise khulta hai

Teen scores 7, 80 aur 90 par `(0LL + ... + scores)` ka matlab `((0LL + 7) + 80) + 90` hai, jo 177 hai, sab `long long` mein. Ginti 7 ke liye 0, phir 80 ke liye 1 aur 90 ke liye 1 jodti hai, yaani 2.

**Kyun ye example?** compiler har use hone wali argument list ke liye aisi ek chain likhta hai.

### Brute force

0 se 6 tak har length ke liye overload likho. Ye chaudah functions hain, aur saatve score ke liye do aur chahiye.

### Optimal

`template <class... Ts>` declare karo aur `Ts... scores` lo. Binary fold ki start value hoti hai, isliye khaali pack par bhi chalta hai. `0LL` se shuru karne par har jod `long long` mein hota hai. Ginti ke liye fold ke andar har score ko 1 ya 0 banao.

## Code likho

Input padho, `totalRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(1) hai.

Aam galti: `int` mein jodna; normal scores par sahi dikhta hai aur total lagbhag 2 * 10^9 paar karte hi galat ho jaata hai.

**Fold ko usi type ki start value do jo wapas chahiye.**
