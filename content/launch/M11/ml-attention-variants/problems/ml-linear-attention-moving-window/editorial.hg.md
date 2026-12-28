## Samasya

**Sirf pichhle `w` tokens par linear attention do, jaldi, aur tab bhi sahi jab bade features ke baad bahut chhote aayen.**

```text
Input         Output
1             5.000000
4 2 1 1 0 1   5.000000
1             30.000000
1             60.000000
1
5
1e9
1e-9
2e-9
1e-9
5
10
40
100
```

Token 2 ki window mein features 1e-9 aur 2e-9 hain, isliye output (10 + 80) / 3 = 30 hai, chahe theek pehle 1e9 aaya tha.

## Samasya samjho

- Query sum se bahar aa jaati hai, isliye features ke aur features guna values ke window sums kaafi hain.
- Saare features positive hain, isliye bina subtraction wala sum apne lagbhag saare digits rakhta hai.
- `w` text se lamba ho sakta hai; tab har window token 0 se shuru hoti hai.

> **Note:** Yahi do passes har us cheez par chalte hain jise jod sakte ho par wapas nahi nikaal sakte, jaise maximum ya matrices ka product.

## Hal tak pahuncho

### Example 1: saat tokens aur teen ki window

Maano features 1 se 7 hain. Blocks (1, 2, 3), (4, 5, 6), (7) hain. Block ki shuruaat se sums: 1, 3, 6, 4, 9, 15, 7. Block ke ant tak sums: 6, 5, 3, 15, 11, 6, 7. Window (3, 4, 5) ant wala sum 3 aur shuruaat wala sum 9 hai: 12. Window (4, 5, 6) poora ek block hai: 15.

**Kyun ye example?** Isme ek window do blocks par hai aur ek khud poora block hai.

### Brute force

Har window dobara jodo. 200,000 tokens aur 100,000 ki window par ye lagbhag 15 billion terms hain.

### Optimal

Subtraction wale running totals tez hain, par 1e9 ke baad float ko 1e-9 dikhta hi nahi, isliye farq sirf shor hai. Tokens ko `w` ke blocks mein kaato. Har block ke andar baayein se aur daayein se `cumsum` lo. $t$ par khatam hone wali window $s = t - w + 1$ se shuru hoti hai. $s$ block ki pehli jagah ho to $t$ par baayein wala sum hi jawab hai; warna usme $s$ par daayein wala sum jodo. $f_t$ se multiply karo aur divide karo.

## Code likho

Input padho, `window_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d · e) hai aur extra space O(n · d · e) hai.

Aam galti: Naya token jodna aur purana ghatana. Bade token ki galti total mein hamesha ke liye reh jaati hai.

**Ghata nahi sakte to har window ko ek tay border par baanto aur do jaane hue hisse jodo.**
