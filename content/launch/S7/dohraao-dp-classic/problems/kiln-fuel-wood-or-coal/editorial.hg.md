## Samasya

**Har din lakdi ya koyla chuno taaki total kharch sabse kam ho, aur koyla lagataar do din se zyada na jale.**

```text
Input       Output
5 2         25
9 9 9 9 9
3 3 3 3 3
```

Koyla bahut sasta hai, par teesra koyla din mana hai, isliye din 3 par lakdi aur do badlaav charge: 25.

## Samasya samjho

- Har din theek ek fuel lagta hai.
- Saath wale do din alag hon to `S` lagta hai.
- Lagataar teen koyla din kabhi nahi.

> **Note:** Har din sasta fuel chunna badlaav charge aur limit ko nazarandaaz karta hai.

## Hal tak pahuncho

### Example 1: ek baar charge dena faaydemand

S = 5, lakdi 6, 6 aur koyla 8, 1 lo. Lakdi phir koyla 6 + 1 + 5 = 12 hai. Do din lakdi bhi 12 hai. Do din koyla 9 hai, jo best hai.

**Kyun ye example?** Mehnga pehla koyla din badlaav charge bacha sakta hai.

### Brute force

Fuel ki saari 2^n strings try karke har ek check karo. 20 din par chalta hai, 100000 par nahi.

### Optimal

Aage ki baat aaj ke fuel par, aur koyle ke liye kitne din lagataar jala us par nirbhar hai. To teen kharch rakho: `wood`, `one` (koyle ka pehla din) aur `two` (doosra). Nayi lakdi lakdi se muft aati hai, ya kisi bhi koyla state se S dekar. Pehla koyla din sirf lakdi se S dekar aata hai. Doosra koyla din sirf `one` se. Ant me teeno me sabse chhota lo.

## Code likho

Input padho, `cheapestFire` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kiln-fuel-wood-or-coal-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `two` se ek aur koyla din hone dena.

**Run par limit ho to extra states banao.**
