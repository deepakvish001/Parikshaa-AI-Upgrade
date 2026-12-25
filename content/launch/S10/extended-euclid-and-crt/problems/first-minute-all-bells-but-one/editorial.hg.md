## Samasya

**Wo pehla minute batao jab, shayad ek ko chhod kar, saari ghantiyaan bajti hain.**

```text
Input   Output
3       5
4 1
6 3
5 0
```

Ghanti 1 chhodne par minute 15, ghanti 2 chhodne par minute 5, aur ghanti 3 chhodne par minute 9 milta hai. Sabse chhota 5 hai.

## Samasya samjho

- Ghanti `i` un minutes par bajti hai jinka `p_i` se remainder `r_i` hai.
- Utsav shuru hote waqt zyada se zyada ek ghanti chup ho sakti hai.
- Minute 0 bhi ginta hai.

> **Note:** Jis minute par saari ghantiyaan bajti hain wo kisi ek ko chhodne par bhi mil jaata hai.

## Hal tak pahuncho

### Example 1: ek alag ghanti

Periods 3, 4, 5 aur remainders 2, 3, 0 lo. Ghanti 3 ke bina pehla minute 11 hai, ghanti 2 ke bina 5, aur ghanti 1 ke bina 15. Jawab 5.

**Kyun ye example?** Teeno ko minute 35 chahiye, to bina kisi takraav ke bhi ek ko chhodna matter karta hai.

### Brute force

Minute dar minute try karo. lcm 10^18 tak ho sakta hai.

### Optimal

Congruences ka merge kisi bhi kram me chalta hai, aur do jude natije phir se jud sakte hain. Isliye daayin taraf se `after[i]` banao, yaani ghanti `i` se `n` tak ka merge. Baayin taraf se `i` se pehle wali ghantiyon ke merge ke saath chalo, aur use `after[i+1]` se jodo. Namumkin natija namumkin hi rehta hai. Har ghanti par teen merges lagte hain.

## Code likho

Input padho, `firstMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-minute-all-bells-but-one-run]]

Time complexity O(n · log) hai aur extra space O(n) hai.

Aam galti: jo pehli ghanti takraaye use chhod dena. Galat ghanti koi pehle wali bhi ho sakti hai.

**Ek chhod kar sab, ye prefix aur suffix ka kaam hai.**
