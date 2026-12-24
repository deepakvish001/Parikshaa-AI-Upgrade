## Samasya

**Khet ki pehredari ka sabse sasta tareeka nikaalo jisme lagataar do raatein kabhi khali na hon.**

```text
Input       Output
5           5
5 2 8 3 9
```

Raat 2 aur 4 par guard ka kharcha 2 + 3 = 5 hai. Raat 1, 3 aur 5 khali hain, lekin inme se koi do saath saath nahi.

## Samasya samjho

- `cost[i]` raat `i` ke guard ka daam hai.
- Raaton ka koi bhi set chun sakte ho.
- Akeli ek khali raat chalti hai. Do saath nahi chalti.

> **Note:** Aakhri raat khud khali reh sakti hai. Tab usse pehli raat par guard hona zaroori hai.

## Hal tak pahuncho

### Example 1: mehngi raaton ke beech ek sasti raat

Costs 4, 4, 1, 4 lo. Raat 1 par guard ka total 4. Raat 2 ka 4 + 0 = 4. Raat 3 ka 1 + 4 = 5. Raat 4 ka 4 + 4 = 8. Jawab min(5, 8) = 5.

**Kyun ye example?** Isse dikhta hai ki best plan hamesha aakhri raat par khatam nahi hota, isliye ant me do values dekhni padti hain.

### Brute force

Raaton ka har set try karo, jin me do khali raatein saath hain unhe hatao, aur sabse sasta rakho. 2^n sets hote hain, 100000 raaton ke liye namumkin.

### Optimal

Ek guard wali raat `i` socho. Usse pehla guard raat `i - 1` ya `i - 2` par hona chahiye, warna beech me do raatein khali reh jaati hain. To raat `i` par khatam hone wala sabse sasta plan uska kharcha aur un do totals me chhota wala hai. Dono totals 0 se shuru karo, kyunki pehli raat se pehle kuch nahi chahiye. Ant me aakhri guard raat `n` ya `n - 1` par hai, to chhota lo. Sirf do numbers rakhne padte hain.

## Code likho

Input padho, `cheapestWatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crop-night-watch-cheapest-plan-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf aakhri raat wala total lautana, ya bina doosre plan dekhe har doosri raat par guard rakhna.

**Poochho ki pichhla chuna hua item kahan ho sakta hai, formula khud mil jaata hai.**
