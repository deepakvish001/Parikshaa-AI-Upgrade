## Samasya

**Diye columns mein kaunsi `h` lagataar rows ka score sabse bada hai, aur haath se chuni rows ka total kaise nikalein?**

```text
Input             Output
3 2               2 22
1 1 0 0 0 0 0 0   4
2 2 0 0 0 0 0 0
9 9 0 0 0 0 0 0
1 2 1 2
2 1 1 2 2
```

Columns 1 aur 2 mein rows 2, 4 aur 18 ki hain. Do rows ke blocks 6 aur 22 ke hain, isliye answer row 2 hai. Doosri query akeli row 2 jodti hai.

## Samasya samjho

- `hall` memory ka ek thos tukda hai, isliye `hall + t` row `t` ka address hai.
- `picked` alag alag pointers ki table hai; uski entries kisi bhi row ko, kisi bhi order mein, point kar sakti hain.
- Total 2000 million se bada ho sakta hai, isliye `long long` chahiye.

> **Note:** 2-D array `int **` nahi hota: usme koi pointer nahi, sirf numbers row ke baad row rakhe hote hain.

## Hal tak pahuncho

### Example 1: paanch rows par khiskta block

Ek column mein rows 4, -1, 3, 5, -2 hain aur `h` 3 hai. Pehla block 4 - 1 + 3 = 6. Neeche khiske to 5 aaya aur 4 gaya: 7. Phir khiske to -2 aaya aur -1 gaya: 6. Sabse bada 7 hai, to doosri row ka pointer return hota hai.

**Kyun ye example?** jeetne wala block beech mein hai, aur har step mein sirf do rows lagi.

### Brute force

Har pehli row ke liye saari `h` rows dobara jodo. 12000 rows, 6000 ke aas paas `h` aur 1000 queries par ye lagbhag paanch sau billion additions hain.

### Optimal

Padosi blocks mein do ko chhod kar saari rows common hain. Pehla block jodo, phir har agle `top = hall + t` ke liye row `top[h - 1]` jodo aur `top[-1]`, yaani abhi peechhe chhooti row, ghatao. Pehle strictly bade total wala pointer rakho. Ek query mein lagbhag `rows * w` steps lagte hain. Chuni rows mein `picked[i]` ek `int *` hai, to `picked[i][c]` seat tak pahunchta hai.

## Code likho

Input padho, `best_block` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * rows * w) hai aur extra space O(1) hai.

Aam galti: best total ko 0 se shuru karna; sirf kharab seats wale hall mein tab galat block aata hai.

**`int (*)[COLS]` row dar row chalta hai; `int **` rakhe hue pointers ko follow karta hai.**
