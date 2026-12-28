## Samasya

**Teen naram mod mein se ek ke saath feed-forward layer chalao, pehle beech ka size nikaal kar aur ek flat array ko matrices mein kaat kar.**

```text
Input                  Output
2                      3
2 1 swiglu 3 9         1.327646
1                      -0.807971
-2                     4
1 0 -1 2 1 1 1 3 0.5   1.869290
1 1 gelu_tanh 1 8
1
1 -1 0.5 0 2 1 1 3
```

Case 1 mein beech ka size 3 hai, isliye nau weights teen teen ke teen matrices hain. Shabd 1 se 0.731059 · 2 · 1 + 0 - 0.268941 · 1 · 0.5 = 1.327646 milta hai.

## Samasya samjho

- `size` use karna zaroori nahi: `h` seedha `d` aur `multiple` se nikalta hai.
- Dono GELU mein `multiple` se kuch nahi badalta.
- Exact aur tanh wale roop mein lagbhag 0.0005 tak ka farq hota hai, jo chhoot se bahut zyada hai.

> **Note:** 8d/3, 4d ka do tihai hai. Itni chaudai ke teen matrices mein utne hi weights lagte hain jitne 4d chaudai ke do matrices mein.

## Hal tak pahuncho

### Example 1: 4 numbers wale shabd ke liye beech ka size

d = 4: 8 · 4 = 32, aur 32 / 3 neeche aakar 10. Multiple 4 ho to upar agla 12 hai; multiple 5 ho to 10 hi rehta hai. GELU 16 leta.

**Kyun ye example?** Ek case upar jaata hai aur ek wahi rehta hai; rounding inhi do jagah galat hoti hai.

### Brute force

Beech ka har number apne loops se nikaalo. 600 shabd aur 256 ke beech par ye Python mein karodon steps hain.

### Optimal

Whole division se `h` nikaalo, flat array ko `d · h` aur `2 · d · h` par kaato, aur poori table ke liye matrix products lo. Gate ko z / (1 + exp(-z)) likhna surakshit hai: bahut negative z par power infinity hoti hai aur gate 0.

## Code likho

Input padho, `soft_layer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d h) hai aur extra space O(n h + size) hai.

Aam galti: Gate ko exp(z) / (1 + exp(z)) likhna. z = 1000 par dono infinite hain aur result number hi nahi rehta.

**Naram mod chhote negative numbers ko thoda nikalne deta hai, isliye unke weights bhi seekh sakte hain.**
