## Samasya

**Aadhi-adhuri membership ki table se har group ka weight, mean aur covariance nikalo.**

```text
Input        Output
1            0.500000 0.666667
3 1 2 0.50   1.388889
0.00         0.500000 7.333333
2.00         14.722222
10.00
1.00 0.00
0.50 0.50
0.00 1.00
```

Beech wala shopper har group mein aadha gina jaata hai, isliye dono groups ka size 1.5 aur weight barabar hai; means 0.666667 aur 7.333333 hain.

## Samasya samjho

- Weights ka sum 1 hai kyunki har shopper poora baanta jaata hai.
- Mean aur covariance group ke size se divide hote hain, `n` se kabhi nahi.
- Covariance mein naya mean lagta hai, jo abhi nikala gaya.

> **Note:** Floor ek suraksha hai. Jis group mein ek hi point ho, ya points ek line par hon, uski covariance ka inverse nahi banta, aur mixture fit ke agle round mein zero se division ho jaata.

## Hal tak pahuncho

### Example 1: ek chhota tedha group

Points (0, 0) aur (4, 2), shares 0.75 aur 0.25. Size 1 hai, mean (1, 0.5). Gaps (-1, -0.5) aur (3, 1.5) hain. Pehle number ka variance: 0.75 · 1 + 0.25 · 9 = 3. Covariance cell: 0.75 · 0.5 + 0.25 · 4.5 = 1.5. Doosra variance 0.75 hai. Floor 0.1 se 3.1 aur 0.85 bante hain, aur 1.5 waisa hi rehta hai.

**Kyun ye example?** Dono points ek line par hain, isliye floor ke bina determinant 3 · 0.75 - 1.5 · 1.5 = 0 hai.

### Brute force

Groups, shoppers aur matrix ki dono taraf par loop chalao. 2500 shoppers, 10 groups aur 30 numbers par ye plain Python mein 22 million se zyada products hain, kai second.

### Optimal

Transposed shares guna `x` ek hi product mein saare weighted sums deta hai. Har group ke liye uska mean ghatao, rows ko shares se scale karo aur bina scale wali rows se multiply karo: wahi product saare outer products ka sum hai. Khaali group ke liye zeros ki jagah shares 1 rakho, aur weight 0 hi rehne do.

## Code likho

Input padho, `refit_groups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k d^2) hai aur extra space O(n d + k d^2) hai.

Aam galti: Product ki dono taraf rows ko scale kar dena. Tab har share do baar lagta hai, square ban kar.

**Har sum mein share hota hai, aur har division group ke apne size se.**
