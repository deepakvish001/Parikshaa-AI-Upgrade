## Samasya

**Har metric ke liye do kitchens ka farq uske apne error ke kadmon mein naapo, aur batao ki wo error kitne data par tika hai.**

```text
Input   Output
2       -3.221549065 0.774596669
3 4 2   2.631005766 3.000000000
20 5    0.000000000
24 5    0.000000000
28 5
30 1
31 3
33 5
34 7
2 2 1
7
7
9
9
```

Metric 1 mein kitchen A ka squared error 5.3333 hai aur B ka 0.8333, isliye -8 ka farq -3.22 kadam hai. A sirf 3 orders ke saath zyada error laati hai, isliye `df` 2.63 hai, A ke 2 ke paas.

## Samasya samjho

- Har column ka ek jawab: rows orders hain, columns metrics.
- Sample variance `n - 1` se divide hota hai, kyunki mean usi data se aaya hai.
- `df` ka whole number hona zaroori nahi.

> **Note:** `df` hamesha `n1 - 1`, `n2 - 1` mein se chhote aur poore `n1 + n2 - 2` ke beech rehta hai.

## Hal tak pahuncho

### Example 1: chai ke do stall

Stall A: 2 aur 6 minutes, mean 4, variance 8, squared error 4. Stall B: 1, 1, 4, mean 2, variance 3, squared error 1. Isliye t = 2 / root 5 = 0.894 aur df = 25 / (16 / 1 + 1 / 2) = 1.515.

**Kyun ye example?** A ke paas values kam hain aur failaav zyada, isliye dikhta hai ki `df` lagbhag A ki ek free value tak gir jaata hai.

### Brute force

Ek baar mein ek metric lo aur saare orders par loop chalao. 100,000 numbers par har pass mein kareeb 100,000 seedhe steps hain; jawab sahi hai, par code wahi dohrata hai jo NumPy ek call mein karta hai.

### Optimal

Axis 0 par means aur variances har metric ka ek number dete hain. Har variance ko apne group ke size se divide karo; yahi do arrays saare metrics ke dono formulas ek saath dete hain. Sabse badi value sabse chhoti ke barabar ho to column constant hai; uske denominator mein 1 rakho aur ant mein 0 likho.

## Code likho

Input padho, `gap_per_metric` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n1 + n2) k) hai aur extra space O(k) hai.

Aam galti: Dono kitchens ko ek hi variance mein milana. Chhota group hi uneven ho to error bahut chhota nikalta hai aur kismat asli farq jaisi lagti hai.

**Har group apna error khud laaye, aur jod par utna hi bharosa karo jitna uske sabse kamzor hisse par.**
