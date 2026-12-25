## Samasya

**Har us leave ke absent din jodo jisme kam se kam k din hain.**

```text
Input    Output
3        3
AAHAPA
```

`AAHAPA` ki pehli leave ke andar ek holiday hai jo use todti nahi.

## Samasya samjho

- Sirf `P` leave ko khatam karta hai.
- `H` na din jodta hai na leave todta hai.
- Paid leave ke saare absent dino ka paisa milta hai.

> **Note:** Aakhri leave mahine ke aakhri din tak ja sakti hai.

## Hal tak pahuncho

### Example 1: beech me holiday

`k = 2` aur `PAHAPAH` me pehli leave ke 2 absent din hain, to paisa milta hai. Doosri me 1 hai, to nahi. Jawab 2 hai.

**Kyun ye example?** Isme leave ke andar holiday bhi hai aur end me chhoti leave bhi.

### Brute force

Har absent din se left aur right chal kar leave naapo. Ye quadratic hai.

### Optimal

Abhi wali leave ka ek counter rakho. `A` par 1 jodo aur `H` par kuch mat karo. `P` par counter kam se kam `k` ho to total me jodo aur reset karo. Loop ke baad ye ek baar aur karo, ya end me ek extra `P` laga do.

## Code likho

Input padho, `rebateDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-rebate-leave-days-count-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: aakhri din ke baad khuli reh gayi leave ko bhool jaana.

**Runs scan karte waqt aakhri run ko zaroor band karo.**
