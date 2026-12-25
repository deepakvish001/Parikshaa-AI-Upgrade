## Samasya

**`L` aur `R` ke beech wo balls gino jin par `a^k mod m`, `b` ke barabar hai, aur pehli batao.**

```text
Input         Output
5             3 2
2 4 7 0 10    0 -1
2 3 7 0 10    1 6
2 1 7 4 8     0 -1
3 7 10 4 6    4 6
3 9 10 3 20
```

`a = 2`, `m = 7` me board ka period 3 hai aur 4 pehli baar ball 2 par dikhta hai. 0 se 10 ke andar ye balls 2, 5 aur 8 hain.

## Samasya samjho

- Ball `k` par board `a^k mod m` dikhata hai.
- `a` aur `m` me common factor nahi, to list 1 par lautti hai aur shuru se dohrati hai.
- Jo `b` kabhi nahi aata uska jawab `0 -1` hai.

> **Note:** `R` 10^15 hai, to balls chalayi nahi ja saktin. `m` 10^9 tak hai, to ek period bhi lamba hai.

## Hal tak pahuncho

### Example 1: ek window jo pehle hit ke baad shuru hoti hai

`a = 3`, `m = 7`, `b = 2` lo. Board 1, 3, 2, 6, 4, 5 dikhakar dohrata hai, to 2 pehli baar ball 2 par aur period 6. Window 5 se 20 ke liye 2 se 6 ke kadam lo: ball 8 pehli hai. 14 aur 20 bhi fit hain, to jawab `3 8`.

**Kyun ye example?** Pehla hit window se pehle hai, jise laparwah solution aage badhana bhool jaata hai.

### Brute force

`R` tak har ball chalao. `R` 10^15 ho to ye kabhi khatam nahi hota.

### Optimal

Hits `k0`, `k0 + p`, `k0 + 2p` hain, `k0` pehla hit aur `p`, `a` ka order. Sabse chhota `k ≥ 1` jisme `a^k = b` ho, uske liye `√m` se thoda bada `n` lo aur `k = i·n - j` likho. Equation `a^(i·n) = b·a^j` ban jaati hai. Saare `b·a^j` table me sabse bade `j` ke saath rakho, phir `i = 1, 2, …` chalo. Ise `b` ke liye, aur `p` ke liye 1 par lagao. `b` 1 ho to `k0` 0 hai. Aakhir me `k0` ko kam se kam `L` tak le jao aur bachi window ko `p` se divide karo.

## Code likho

Input padho, `ballWindow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-scoreboard-multiplier-ba-run]]

Time complexity O(t · √m) hai aur extra space O(√m) hai.

Aam galti: period ko `m - 1` maanna. `a` ka order bahut chhota ho sakta hai, ya `m` composite.

**Ek discrete log pehle hit ke liye, ek period ke liye, phir seedha division.**
