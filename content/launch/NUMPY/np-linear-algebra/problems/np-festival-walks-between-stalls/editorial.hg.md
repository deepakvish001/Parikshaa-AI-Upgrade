## Samasya

**Stall 1 se har stall tak exactly `k` kadam ke kitne raste jaate hain?**

```text
Input   Output
1       1 0 1
3 5 2
0 0
4 0
8 0
```

Stalls ek line 1-2-3 banate hain, isliye stall 1 se do kadam ya to wapas aate hain ya stall 3 pahunchte hain.

## Samasya samjho

- Raasta tab hai jab squared doori `R²` se zyada na ho; square root ki zarurat nahi.
- Kisi stall ka khud se koi raasta nahi.
- `k` das lakh ke das lakh guna tak ho sakta hai, isliye answer modulo 1000003 mein liya jaata hai.

> **Note:** walk usi raaste se wapas bhi ja sakta hai.

## Hal tak pahuncho

### Example 1: stalls ka chhota ring

Chaar stalls ek ring 1-2-3-4-1 mein jude lo. 1 kadam ke baad counts `0 1 0 1` hain. 2 kadam mein har stall apni ginti padosiyon ko bhejta hai, to `2 0 2 0`. 3 kadam par `0 4 0 4`. Har kadam row ka table se ek multiplication hai.

**Kyun ye example?** wahi kadam dohraata hai, aur matrix power yahi karta hai.

### Brute force

Do loops se saare pairs check karo aur lists ko haath se multiply karo. Ye sahi hai, par 60 by 60 table ke liye plain Python dheema hai, aur ek ek kadam kabhi khatam nahi hota.

### Optimal

`xy[:, None, :] - xy[None, :, :]` ek saath har farak deta hai, to squared distances ek sum hain. Diagonal mein 0 bharo. Phir table ko baar baar square karo aur jab `k` ka bit set ho to result mein multiply karo, har product ke baad `% 1000003` lo. Numbers lagbhag `6·10^13` se neeche rehte hain, `int64` ke andar.

## Code likho

Input padho, `walk_counts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n³ log k) hai aur extra space O(n²) hai.

Aam galti: `matrix_power` chala kar sirf ant mein modulo lena; `int64` bina warning ke wrap ho jaata hai.

**Power ke andar reduce karo, baad mein nahi.**
