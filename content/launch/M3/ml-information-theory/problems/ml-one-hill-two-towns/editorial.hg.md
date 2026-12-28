## Samasya

**Kai ubhaar wali bheed par ek bell curve fit karo, ek baar measure A se formula ke saath aur ek baar measure B se list mein se.**

```text
Input     Output
1         0.000000000 34.655446902 1 0.287682072
2 3
3 -20 1
1 60 1
0 35
-20 1
60 1
```

A centre 0 aur spread 34.655 chunta hai, dono towns ke upar ek pahaadi jiska beech khaali hai. B bade town wala curve chunta hai aur sirf log(1 / 0.75) deta hai.

## Samasya samjho

- `people` counts hain, isliye pehle unhe unke jod se divide karo.
- Spreads standard deviations hain; average se pehle unka square lo.
- B aur A alag hain: B ka average pahaadi par chalta hai, bheed par nahi.

> **Note:** A $p$ se $q$ ki KL divergence hai, jise maximum likelihood chhota karta hai. B doosri disha hai, jo variational inference mein kaam aati hai.

## Hal tak pahuncho

### Example 1: do chhote towns

Do log centre 0 par aur do centre 4 par, dono ka spread 1. Mean 2 hai. Variance town ke andar 1 plus towns ke beech 4 hai, yaani 5, aur $s$ 2.236 hai.

**Kyun ye example?** 4 ko bhoolne par spread 1 aata, yaani pahaadi wahan khadi hoti jahan koi nahi rehta.

### Brute force

$m$ aur $s$ ko numerical sums se dhoondho, aur har tayyar curve ko teen seedhe loops se jaancho. Town aur curve ke 3,000 jodon par ye 3.6 million exponentials hain.

### Optimal

A ka badalne wala hissa $\log s$ plus $(x - m)^2$ ka average bata $2 s^2$ hai. $m$ ki slope mean par 0 hoti hai. $s$ ki slope tab 0 hoti hai jab $s^2$ doori ke square ka average ho, yaani $\sum_k w_k (r_k^2 + (c_k - m)^2)$. B ke liye grid par har town ka log term nikalo, sabse bada bahar nikaalo, aur baaki ko `exp` se jodo. Constant $\sqrt{2 \pi}$ kat jaata hai.

## Code likho

Input padho, `fit_hill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C K) hai aur extra space O(C K) hai.

Aam galti: Pehle $p(x)$ nikalna aur baad mein logarithm. Chaalis spreads door computer par $p$ 0 hota hai, aur B infinite ho jaata hai.

**A sabko dhakta hai, B ek ghar chunta hai.**
