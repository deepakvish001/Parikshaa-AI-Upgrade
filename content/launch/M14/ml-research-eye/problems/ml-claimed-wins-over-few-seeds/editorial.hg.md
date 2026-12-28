## Samasya

**Har method ko uske seeds par error bar do, aur har claim ki jeet ko un seeds par parkho jo dono ne poore kiye.**

```text
Input            Output
1                7300.000000 200.000000 496.867642
3 3 2 2          7200.000000 195.192213 484.923473
1 2              7350.000000 70.710678 635.300000
12.706 4.303     3 100.000000 24.843382 1
7100 7300 7500   2 50.000000 3176.500000 0
7000 7210 7390
7400 x 7300
0 1
2 0
```

Dono methods seed badalne par lagbhag 200 points hilte hain, par unka difference sirf 10 hilta hai. Uska interval 100 plus ya minus 24.8 hai.

## Samasya samjho

- Spread `n - 1` se banta hai, aur table bhi usi se dekhi jaati hai.
- Table mein row na ho to neeche wali lo, jo zyada chauda aur sambhal kar banaya interval deti hai.
- Crash hua run poora joda hatata hai, sirf ek number nahi.

> **Note:** Do methods ke bars ka ek doosre par chadhna "koi farq nahi" nahi kehta. Wo tabhi kaam ka hota jab runs mein kuch bhi common na hota.

## Hal tak pahuncho

### Example 1: teen seeds, ek chhoti par pakki badhat

A ke 40, 60, 80 hain aur B ke 38, 57, 79. Differences 2, 3, 1 hain, mean 2 aur sd 1. T(2) = 4.303 se half 4.303/1.732 = 2.48 hai, isliye -0.48 se 4.48 ke interval mein 0 abhi bhi hai. Teen seeds yahan kam hain.

**Kyun ye example?** Isse dikhta hai ki har seed par jeet kar bhi baat saabit na ho.

### Brute force

Har list banao aur us par loop chalao. Ye sahi hai, bas bahut claims par plain Python mein dheema hai.

### Optimal

Rows ki ek mask wali summary likho: ginti, mean, sd, half. Use scores par chalao, phir rows ke differences par, "dono poore hue" mask ke saath. Mask par sums saare claims ek saath nipta dete hain, aur do se kam numbers wali rows ko ant mein -1 milta hai.

## Code likho

Input padho, `check_wins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((m + c) s) hai aur extra space O(c s) hai.

Aam galti: Dono methods ke apne means ghata dena. Agar ek ka mushkil seed gayab hai to gap bas kismat hai.

**Same seeds jode banate hain, isliye difference ko parkho, do bars ko nahi.**
