## Samasya

**Har valve ke liye 0 se K tak ki integer opening chuno jisse saare pair rules maane jayein, ya batao ki aisi koi nahi.**

```text
Input      Output
3 3 3      YES
2 1 2 5    2 3 0
1 1 3 3
3 1 2 -1
```

Sum wala rule aur strict order pehle do valves ke liye sirf 2 aur 3 chhodte hain, aur teesra chhota hona chahiye.

## Samasya samjho

- Rules me sum aur difference dono hain, to sirf differences par shortest path kaafi nahi.
- K zyada se zyada 100 hai, to har valve ki values kam hain.
- Rule me same valve do baar aa sakta hai.

> **Note:** Koi bhi valid setting chalegi.

## Hal tak pahuncho

### Example 1: sirf ranges kyun kaafi nahi

t1 + t2 = 3 lo, dono 0 se 3 ke beech, aur t1 = t2. Ranges chahe jitni narrow karo, dono 0 se 3 hi rehti hain, phir bhi 2·t1 = 3 ka koi integer jawab nahi.

**Kyun ye example?** Isse dikhta hai ki rules sirf milkar bhi fail ho sakte hain.

### Brute force

Openings valve dar valve try karo. 200 valves aur har ek ki 101 values par ye namumkin hai.

### Optimal

Har level ke liye boolean "t_i ≥ k" banao. Ye ordered hone chahiye: level k+1 se level k nikalta hai. Level 0 true aur level K+1 false hai. Sum limit kehti hai: t_u ≥ k ho to t_v kam se kam c−k+1 nahi. Sum demand kehti hai: t_u zyada se zyada k ho to t_v ≥ c−k. Difference kehta hai: t_u ≥ k ho to t_v ≥ k−c. Sab do literals wale clauses hain. Implication graph banao, strongly connected components nikalo, aur variable aur uska ulta ek component me hon to fail. Warna har opening sabse upar wala true level hai.

## Code likho

Input padho, `valveSettings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:valve-openings-under-pair-rule-run]]

Time complexity O((n + m) · K) hai aur extra space O((n + m) · K) hai.

Aam galti: Ordering wale clauses bhool jaana, ya clause ke do implications me se ek bhool jaana.

**Chhota integer haan-na thresholds ki row ban sakta hai, aur tab 2-SAT sums bhi sambhal leta hai.**
