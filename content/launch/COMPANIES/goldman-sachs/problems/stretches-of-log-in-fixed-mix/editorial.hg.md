## Samasya

**Log ke wo tukde gino jinme B, S aur R ki ginti ka ratio `x : y : z` ho.**

```text
Input   Output
1 1 1   2
BSRB
```

Har ek chahiye, to `BSR` aur `SRB` sahi hain. Poore log `BSRB` me do buy hain, to wo nahi.

## Samasya samjho

- Stretch matlab lagataar letters ka tukda.
- Ratio ka koi bhi multiple chalega, aur common factor ho to `x, y, z` se chhota bhi.
- Jawab 2^31 se bada ho sakta hai.

> **Note:** Do sharten `y·B = x·S` aur `z·S = y·R` poora ratio sirf poore numbers me keh deti hain.

## Hal tak pahuncho

### Example 1: lambe match wala ratio

`x : y : z = 2 : 1 : 1` aur log `BBSRBBSR` lo. Log se pehle, 4 letters ke baad aur 8 letters ke baad state (0, 0) hai. In teen barabar states se aapas me 3 stretches bante hain. Doosre barabar states, jaise letter 1 aur 5 ke baad wale, har jodi par ek aur dete hain.

**Kyun ye example?** Isse dikhta hai ki ek state kai baar aa sakta hai, aur har pehli copy ginti me aati hai.

### Brute force

Har start aur end chalti ginti ke saath try karo. 2 · 10^5 letters par karib 2 · 10^10 steps lagte hain.

### Optimal

Har prefix ki jodi `(y·B − x·S, z·S − y·R)` nikaalo. Stretch ke andar ki ginti prefix ginti ka farak hai, to dono equations tabhi sach hain jab end wali jodi start se pehle wali jodi ke barabar ho. Baayein se daayein chalo aur map me rakho ki har jodi kitni baar aayi. Wo number jawab me jodo, phir map me ek badhao. Khaali prefix ke liye (0, 0) pehle daalo.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stretches-of-log-in-fixed-mix-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `B − S` aur `S − R` wale farak lagana, jo sirf 1 : 1 : 1 par chalta hai.

**Ratio wale niyam ko zero hone wali quantities me badlo, phir dohrate prefix states dhoondho.**
