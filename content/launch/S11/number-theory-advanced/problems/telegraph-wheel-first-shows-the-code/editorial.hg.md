## Samasya

**Cycle me lagne wale multipliers ke saath, prime modulo me, wo pehla second batao jab number b ho.**

```text
Input    Output
13 2 9   4
2 5
```

`p = 13` aur tape 2, 5 me wheel 1, 2, 10, 7, 9 dikhata hai. To 9 pehli baar second 4 par aata hai, do poore chakkar ke baad.

## Samasya samjho

- Tape dohraati hai, to number ke saath us par jagah `r` bhi maayne rakhti hai.
- Ek poora chakkar `A` se guna karta hai, jo saare multipliers ka product hai.
- Second lagbhag 5 · 10^12 tak bada ho sakta hai.

> **Note:** Wheel ke saare numbers 1 aur p - 1 ke beech hain, to har multiplier ka inverse hai.

## Hal tak pahuncho

### Example 1: do ki tape

`p = 11`, tape 3, 2 aur `b = 7` lo. Yahan `A = 6`. Place 0 ko `6^q = 7` chahiye. Place 1 ko `6^q = 7/3 = 6`, to `q = 1` aur `t = 3`. `6^3 = 7` hai, to place 0 `t = 6` deta hai. Chhota wala 3 hai.

**Kyun ye example?** Tape ki pehli jagah baad wala second deti hai, to jagahon ko kram se nahi le sakte.

### Brute force

Wheel ko second dar second ghumao. Isme `k·p` seconds lag sakte hain, bahut zyada.

### Optimal

`t = q·k + r` likho. Chahiye `A^q = b / pre[r]`, jahan `pre[r]` pehle `r` multipliers ka product hai. `q = i·m + j` likho, `j < m`, to `A^(i·m) = b / pre[r] · A^(-j)`. Har `j` aur `r` ke right side ek hi table me rakho, sabse chhota `j·k + r` ke saath. Phir `i = 0, 1, 2, ...` try karo. Pehla hit sabse accha hai, kyunki stored offset `m·k` se chhota hai. Table ka kharcha `m·k` aur jumps ka `p/m` hai, to `m ≈ √(p/k)` se O(√(pk)) milta hai.

## Code likho

Input padho, `firstSecond` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-wheel-first-shows-th-run]]

Time complexity O(√(p·k) + k log p) hai aur extra space O(√(p·k)) hai.

Aam galti: har jagah ke liye √p size ki alag search chalana. 3000 jagahon par ye 10^8 se zyada steps hain.

**Jab ek base ke kai targets hon, to giant steps wali taraf tab tak ghatao jab tak dono taraf barabar na ho.**
