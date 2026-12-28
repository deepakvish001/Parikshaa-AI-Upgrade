## Samasya

**Har row ko baaki rows ke mean se squared distance do, jo baaki rows ki covariance plus ridge mein naapa jaaye.**

```text
Input   Output
1       0.937984
4 1 0   0.314103
1       0.052632
2       49.000000
3
9
```

Khud ko chhod kar row 9 ko sirf 1, 2, 3 dikhte hain aur score 49 hai. Khud ko ginne par variance 12.92 hoti aur score sirf 2.13.

## Samasya samjho

- Baaki rows $n - 1$ hain, isliye unki covariance $n - 2$ se divide hoti hai.
- Ridge divide karne ke baad judta hai aur ek jaise column se inverse ko tootne nahi deta.
- Jo columns saath chalte hain wo saath naape jaate hain.

> **Note:** Khud ko gino aur ridge na ho, to score kabhi $(n-1)^2/n$ se upar nahi jaata, row kitni bhi ajeeb ho. Isiliye faisla baaki rows karti hain.

## Hal tak pahuncho

### Example 1: teen boxes, ek number

Readings 0, 0, 6, ridge 1. Mean 2 hai, aur aakhri row ke liye $z = 4$. Squares ka sum 4 + 4 + 16 = 24, plus $(n-2) \cdot 1$ = 25. To $h$ = 16/25 = 0.64, $c$ = 1.5, aur score 2.25 · 1 · 0.64 / (1 − 0.96) = 36. Seedha: mean 0, variance 0 plus 1, 6 ka square: 36.

**Kyun ye example?** Dono raaste haath se check ho jaate hain.

### Brute force

Har row ke liye nayi covariance banao. 30,000 rows aur 6 columns par ye 30 billion se zyada products hain.

### Optimal

$z_i$ poore mean se doori ho, to $x_i - \mu_i = c\,z_i$. Baaki rows ka products ka sum, poore sum minus $c\,z_i z_i^\top$ hai. Aise badlaav ka inverse pata hai: $h_i$ ban jaata hai $h_i / (1 - c \cdot h_i)$. To saari rows ke liye ek baar solve karo aur $s_i = c^2 (n-2) \cdot h_i / (1 - c \cdot h_i)$ lo.

## Code likho

Input padho, `odd_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d) hai.

Aam galti: Products ke sum mein seedha ridge jod dena. Wo sum baad mein $n - 2$ se divide hota hai, aur uske saath ridge bhi.

**Ek baar sabke saath fit karo, phir har row ka apna hissa formula se nikaal do.**
