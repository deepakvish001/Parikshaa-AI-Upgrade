## Samasya

**Usi dictionary ke andar chhote boxes hataao aur bade boxes split karo.**

```text
Input      Output
2 2        3
dolo 12    dolo+ ors
ors 3      dolo 10
split 10
low 4
```

Split dolo se 2 tablets naye box mein daalta hai. Phir 4 se kam wala check ors aur us naye box dono ko hataata hai, aur dolo ke paas 10 rehti hain.

## Samasya samjho

- Program apni dictionary rakhta hai, isliye function ke andar nayi banane se kuch nahi badalta.
- Split call ki shuruaat wale boxes aur ginti use karta hai.

> **Note:** theek `limit` tablets rehne ke liye kaafi hain.

## Hal tak pahuncho

### Example 1: box aur uska plus box

`a` mein 12 aur `a+` mein 9 hain, size 8. Copy 12 aur 9 kehti hai. `a` 8 par aata hai aur `a+` ko 4 milti hain, to usmein 13 hain. Phir `a+` ko copy wale 9 se dekha jaata hai: wo 1 tablet `a++` ko deta hai aur 12 rakhta hai. Dono ka order nateeja nahi badalta.

**Kyun ye example?** live ginti se jawab alag aata.

### Brute force

Har command par poori nayi shelf banao aur wapas copy karo. Chalta hai, par lamba hai aur wapas copy karna bhoolna aasaan hai.

### Optimal

Loop chalte waqt dictionary ka size nahi badalna chahiye, isliye `list(stock.items())` par loop chalao. Wahi list shuruaat ki shelf ki tasveer bhi hai. Asli box se extra ghatao aur `get` se plus box mein jodo, taaki pehle ki tablets bachi rahein.

## Code likho

Input padho, `remove_low` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * boxes) hai aur extra space O(boxes) hai.

Aam galti: `stock` par loop chalakar andar `del` karna, jisse `RuntimeError` aata hai.

**Copy par chalo, original ko badlo.**
