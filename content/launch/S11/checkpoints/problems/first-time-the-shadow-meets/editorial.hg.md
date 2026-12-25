## Samasya

**Har kahani ke liye wo pehla minute ka double batao jab dono ek hi jagah par hon, ya -1.**

```text
Input         Output
5 4           3
1 2           2
2 3           -1
3 4           -1
2 5
0 1 4 0 4 1
0 1 4 0 5 4
2 1 3 0 5 4
0 1 2 5 2 1
```

Raasta 1-2-3-4 dono siron se chala jaaye to minute 0 par wo 3 corridor door hain, isliye minute 1.5 par milte hain aur program 3 print karta hai.

## Samasya samjho

- Har insaan museum ke andar sirf apne start se aakhri kamre tak hota hai.
- Milna kamre me ya corridor ke andar ho sakta hai.
- Print value minute ka double hai, isliye hamesha poora number hai.

> **Note:** Start times 10^9 tak hain, isliye time ka double 2 · 10^9 ke paas pahunchta hai.

## Hal tak pahuncho

### Example 1: kamron ka seedha corridor

Kamre 1-2-3-4-5 ek line me hain. Chor 1 se 4 tak minute 0 se chalta hai. Guard 5 se 2 tak minute 1 se. Common raasta kamre 2 se 4 hai. Chor kamre 2 par minute 1 par pahunchta hai. Guard kamre 4 par minute 2 par. Time ka fark 1 hai, common lambai 2, to wo milte hain aur minute ka double 1 + 2 + 2 = 5 hai.

**Kyun ye example?** Milna minute 2.5 par corridor ke andar hota hai.

### Brute force

Dono raaste likho aur minute dar minute milao. Raaste me 20000 kamre ho sakte hain aur 10000 kahaniyan hain, karib 2 · 10^8 steps.

### Optimal

Wo sirf un kamron aur corridors par mil sakte hain jo dono raaston par hain, aur tree me ye common hissa ek hi raasta hota hai. Iske sire `a,c`, `a,d`, `b,c` aur `b,d` ke lowest common ancestors me se hote hain: jo dono raaston par hon unhe rakho aur sabse door wale do lo. `x` wo sira hai jahan chor pehle, time `T1` par, pahunchta hai. Guard usi disha me chale to beech ka gap fixed rehta hai, to tabhi milte hain jab wo `T1` par `x` par ho: jawab `2 T1`. Warna wo doosre sire par `T2` par pahunchta hai; `|T1 - T2| ≤ lambai` ho to cross karte hain, aur time ka double `T1 + T2 + lambai` hai.

## Code likho

Input padho, `firstMeetings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-time-the-shadow-meets-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: Sirf kamre check karna, jisse corridor ke andar ka har crossing chhoot jaata hai.

**Pehle do tree raaston ko common raaste tak chhota karo, phir line par hal karo.**
