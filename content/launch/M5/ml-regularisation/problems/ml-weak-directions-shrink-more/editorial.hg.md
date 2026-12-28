## Samasya

**Har penalty ke liye sabse chhota share, shares ka sum, squared error aur ridge weights ka squared size batao.**

```text
Input   Output
1       0.500000000 1.400000000 8.360000000 7.240000000
3 2 2   0.250000000 1.000000000 15.250000000 3.250000000
3 0
0 1
0 0
6 4 2
1 3
```

Dono columns pehle se directions hain, taakat 3 aur 1. Penalty 1 par wo 0.9 aur 0.5 rakhte hain, milkar 1.4 weights. `X` ki teesri row zero hai, isliye uska error 2 kabhi nahi hat sakta.

## Samasya samjho

- Directions `min(n, d)` hain, isliye ek row ho to kai columns hone par bhi ek hi share hai.
- Ek jaise columns se 0 taakat ki direction banti hai, jiska share har penalty par 0 hai.
- Error rows par sum hai.

> **Note:** Effective number directions ki ginti se 0 tak dheere dheere girta hai. Model kitna azaad hai, ye batane ka ye sahi tareeka hai, jabki weights ki ginti wahi rehti hai.

## Hal tak pahuncho

### Example 1: ek lambi aur ek chhoti direction

X ki rows (2, 0) aur (0, 1) lo, y = (5, 5), penalty 4. Shares 4 / 8 = 0.5 aur 1 / 5 = 0.2 hain, yaani 0.7 weights. Fits 2.5 aur 1 hain, error 6.25 + 16 = 22.25 hai, aur weights 1.25 aur 1 ka squared size 2.5625 hai.

**Kyun ye example?** Ek hi penalty mein chhoti direction 80 percent khoti hai aur lambi 50 percent.

### Brute force

Har penalty ke liye naya system solve karo. 10,000 penalties aur 60 columns par ye billions of steps hain.

### Optimal

`X` ko ek baar `U S V^T` mein todo aur `c = U^T y` lo. Direction `i` ka weight `s_i c_i / (s_i^2 + lam)` hai, aur `V` se ghumane par lambai nahi badalti, isliye squared size inke squares ka sum hai. Andar bacha error `lam / (s_i^2 + lam)` guna `c_i` hai. Jahan `U` nahi pahunchta, `|y|^2 - |c|^2`, wo har penalty mein judta hai. `lam` ko column banao to ek table mein saari rows aa jaati hain.

## Code likho

Input padho, `shrink_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d min(n, d) + m min(n, d)) hai aur extra space O(n d + m min(n, d)) hai.

Aam galti: `y` ka wo hissa bhool jaana jo saari directions se bahar hai. Rows columns se zyada hon to error jhootha achha dikhta hai.

**Directions ek baar nikalo, phir har penalty bas ek chhota sum hai.**
