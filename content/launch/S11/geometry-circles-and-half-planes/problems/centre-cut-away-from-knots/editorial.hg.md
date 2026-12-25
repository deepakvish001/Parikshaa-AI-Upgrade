## Samasya

**Centre se jaane wali aisi line dhundho jiska sabse paas wala knot jitna ho sake door ho.**

```text
Input   Output
4       2.400000000
3 0
0 4
-3 0
0 -4
```

Knots dono axes par hain. Tirchhi line dono ko 2.4 door rakh sakti hai, jo har doosri direction se behtar hai.

## Samasya samjho

- Cut poori line hai, to aadhe chakkar ke fark wali directions ek hi cut hain.
- Knot ki doori line ke right angle par naapi jaati hai.
- Centre se door knots sirf chhoti range rokte hain.

> **Note:** Sabse chaude angle ka beech kaafi nahi: paas wale knot ko door wale se zyada angle chahiye.

## Hal tak pahuncho

### Example 1: ek taraf do knots aur ek doosra

Knots (2, 0), (−2, 0) aur (0, 3) lo. Pehle do centre se jaane wali ek hi line par hain, to wahi directions rokte hain. Angle t wala cut unse `2·sin t` aur teesre se `3·cos t` door hai. `tan t = 3/2` par dono barabar, lagbhag 1.66.

**Kyun ye example?** Isse dikhta hai ki line ke liye ulti taraf wale knots ek jaise hain.

### Brute force

Best direction par ghumane se sabse chhoti doori badh nahi sakti, to ek knot right angle par hai ya do knots barabar door hain. Aisi saari directions try karo aur har knot naapo: cubic.

### Optimal

Poochho: kya cut saare knots se `d` door reh sakta hai? `p` doori aur angle `a` wala knot tab `d` se paas hai jab line ki direction π ke modulo me `a` ke `asin(d/p)` ke andar ho. To `d` chalega agar ye open ranges `[0, π)` ko poora na dhakein. Starts sort karo, π paar karne wali ranges ko shuru me le aao, aur gap dhundho. Bada `d` ranges ko bas chauda karta hai, to `d` par 0 aur sabse chhote `p` ke beech binary search karo.

## Code likho

Input padho, `widestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:centre-cut-away-from-knots-run]]

Time complexity O(n log n · 45) hai aur extra space O(n) hai.

Aam galti: angles ko aadhe ki jagah poore chakkar par fold karna, ya wrap karne wali ranges bhoolna.

**"Har point se door" ko "har point kaun si directions rokta hai" me badlo.**
