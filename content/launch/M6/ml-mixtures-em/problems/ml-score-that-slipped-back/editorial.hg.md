## Samasya

**Ek mixture fit ko theek karo jiska score, theory ke khilaaf, kabhi kabhi ek round se agle mein gir jaata hai.**

```text
Input        Output
1            -17.896686 -14.124097
4 1 1 4.00   1.000000 2.000000 1.000000 4.000000 0.000000 1.000000
0.00 0.00
4.00 0.00
0.00 2.00
4.00 2.00
0.00 0.00
```

Ek hi group ho to saare shares 1 hain, isliye score haath se jaancha ja sakta hai; diya hua program pehli value hi galat deta hai, kyunki spread 4 hai, 1 nahi.

## Samasya samjho

- History mein refits se ek value zyada hai: pehli value shuruaat ki hai.
- Aakhri groups wahi hain jinse history ki aakhri value nikli.
- Sirf chadhta score kuch saabit nahi karta; girta score bug saabit karta hai.

> **Note:** Ye niyam isliye chalta hai kyunki refit abhi ke shares ke liye sabse achha jawab hai, aur shares abhi ki density ke liye bilkul sahi hain. Galat density is daleel ke dono hisse tod deti hai.

## Hal tak pahuncho

### Example 1: ek tedhi covariance

Maan lo covariance 4, 2, 2, 5 hai, determinant 16. Uske lower triangle ki rows (2, 0) aur (1, 2) hain. Diagonal ke logs ka sum 2 · log 2 = 1.386294 hai, jo pehle se hi log 16 ka aadha hai. Gap (2, 1) ke liye triangle se solve karne par (1, 0) aur distance 1 milta hai. Inverse wala formula bhi yahi deta hai: (5 · 4 - 2 · 2 · 2 + 4 · 1) / 16 = 1. Transposed triangle (0.75, 0.5) aur distance 0.8125 deta hai.

**Kyun ye example?** Dono galtiyan ek saath dikhti hain, aur identity matrix ke saath ek bhi nahi dikhti.

### Brute force

Density ko two by two inverse se likho aur stalls, groups aur rounds par loop chalao. Sahi hai, par 5000 stalls, 4 groups aur 20 rounds plain Python mein 400,000 densities hain, ek second ya zyada.

### Optimal

Array wala program rakho. Covariance `low @ low.T` hai, isliye gap par use hatana khud `low` se shuru hota hai, uske transpose se nahi. Determinant diagonal ke product ka square hai, isliye logs ka sum pehle se log determinant ka aadha hai aur use 0.5 ka factor nahi chahiye.

## Code likho

Input padho, `fit_clouds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k · rounds) hai aur extra space O(n · k) hai.

Aam galti: History ko running maximum bana dena. Graph sahi dikhta hai aur groups phir bhi galat hain.

**Jo cheez gir nahi sakti wo gire, to use banane wale sabse chhote hisse ko test karo.**
