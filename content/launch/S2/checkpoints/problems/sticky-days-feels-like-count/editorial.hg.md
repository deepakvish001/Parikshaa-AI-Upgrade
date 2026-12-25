## Samasya

**Wo din gino jinka mehsoos temperature kam se kam limit hai.**

```text
Input         Output
4 36          2
32 35 30 36
80 50 70 40
```

Din 1 ka temperature 32 aur humidity 80 hai, to 5 judta hai aur wo 37 jaisa lagta hai. Din 4 ki humidity 40 hai, to wo 36 hi rehta hai. Ye do din 36 tak pahunchte hain.

## Samasya samjho

- `t[i]` aur `h[i]` ek hi din `i` ke hain.
- Extra degree tabhi aate hain jab humidity 60 se upar ho.
- Jo din theek `limit` jaisa lage wo bhi gina jaata hai.

> **Note:** Whole-number division remainder chhod deta hai, isliye humidity 63 kuch nahi jodti aur 64 ek degree jodti hai.

## Hal tak pahuncho

### Example 1: monsoon ke teen din

Limit 34 lo aur din (30, 76), (34, 20), (31, 68). Pehle me 4 judta hai aur wo 34 jaisa lagta hai, to gina jaata hai. Doosra 34 hi rehta hai aur gina jaata hai. Teesre me 2 judta hai aur wo 33 jaisa lagta hai, to nahi. Jawab 2 hai.

**Kyun ye example?** Isme ek humid din, ek sookha din aur limit se thoda neeche wala din hai.

### Brute force

Mehsoos temperatures ki nayi list banao aur doosre pass me gino. Ye bhi O(n) hai aur 1000 dino ke liye tez hai, par extra list ki zaroorat nahi.

### Optimal

Ek function likho jo ek temperature aur ek humidity le kar mehsoos value lautaye. Dino par loop chalao, use call karo, aur result kam se kam limit ho to 1 jodo.

## Code likho

Input padho, `hotDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sticky-days-feels-like-count-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: humidity 60 ya kam hone par bhi formula lagana, jisse sookhe dino ki value ghat jaati hai.

**Ek chhota helper function ginti wale loop ko aasaan rakhta hai.**
