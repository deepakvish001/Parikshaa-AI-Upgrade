## Samasya

**Naapo ki seedhe raaste kitna kaatte hain aur kitne lambe hain, average speed se chala kar jodiyan dobara banane se pehle aur baad.**

```text
Input          Output
1              1.666667 11.000000 0.000000 9.000000
1 2 1 0.0000
0.0000
3.0000
1.0000
1.0000
0.0000
```

Speed ka ansamjha hissa teen times par 1, 2, 1 hai, isliye Simpson 10/6 deta hai; marammat ke baad jodiyon ka farq theek 3 hai, isliye kuch nahi kaatta.

## Samasya samjho

- $S_{01}$ ki rows shuruaat ki hain; uske transpose ki rows ant ki.
- Naye covariances drive se hi aate hain, $S_{11}$ se nahi.
- Daana sirf ant mein judta hai, aur sirf uske apne covariance mein.

> **Note:** Means sirf cost mein aate hain. Driver mean ko ek hi speed $m_1 - m_0$ se chalata hai.

## Hal tak pahuncho

### Example 1: ek dimension, ant ka shuruaat se rishta nahi

Shuruaat ka variance 1, ant ka 4. Time 0 par jagah hi shuruaat hai: speed aur jagah ka covariance -1 hai, isliye 5 - 1 = 4 bachta hai. Time 1 par covariance 4 hai aur 5 - 16/4 = 1 bachta hai.

**Kyun ye example?** Raaste ke har sire par jodi ka ek hissa pata hota hai, aur doosre hisse ka variance bachta hai.

### Brute force

Shuruaat aur ant ko ek lambe vector mein rakho aur har time par jaani hui jagah elimination se hatao, phir har basis shuruaat ko akele chalao.

### Optimal

$C$ jagah ka covariance hai aur $B$ speed ka jagah ke saath. Mean speed $m_1 - m_0 + B C^{-1}(x - m)$ hai, jisme $m$ mean jagah hai, aur chook speed ke covariance minus $B C^{-1} B^\top$ ka trace hai. Drive ek matrix $P$ ban jaati hai: $P' = B C^{-1} P$, $P(0) = I$. Naye covariances $S_{00} P^\top$ aur $P S_{00} P^\top + qI$ hain. Phir se naapo.

## Code likho

Input padho, `roads_before_after` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((M + K) d^3) hai aur extra space O(M d^2) hai.

Aam galti: $S_{01}$ aur uske transpose ko mila dena. Ek dimension mein kisi ko pata nahi chalta.

**Jab shuruaat hi ant tay kare, tab seedha raasta hi sahi raasta hai.**
