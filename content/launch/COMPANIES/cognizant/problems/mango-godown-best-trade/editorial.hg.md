## Samasya

**Ek kharid aur ek bikri se sabse bada profit nikalo, jo kam se kam d din door hon, aur har din ka kiraya lagta ho.**

```text
Input          Output
6 2 1          5
5 2 9 4 8 11
```

Din 2 par 2 me kharid kar din 6 par 11 me bechne me 4 din ka kiraya lagta hai, to profit 5 hai. Din 4 par 4 me kharid kar din 6 par 11 me bechne me 2 din ka kiraya lagta hai, to profit phir 5 hai. Koi allowed trade isse behtar nahi.

## Samasya samjho

- Trade tabhi allowed hai jab `j - i ≥ d` ho.
- Kiraya dono dino ke beech ke dino ka lagta hai, poori list ke dino ka nahi.
- Trade na karna allowed hai, to jawab kabhi negative nahi hota.

> **Note:** Sabse sasta price hamesha best kharid nahi hota. Purane saste din ne zyada kiraya diya hota hai.

## Hal tak pahuncho

### Example 1: ek purana sasta din aur ek naya

Prices 10, 40, 30, 90 lo, d = 1 aur kiraya 15. Din 1 par 10 me kharid kar din 4 par bechne se 90 - 10 - 45 = 35 milta hai. Din 3 par 30 me kharid kar din 4 par bechne se 90 - 30 - 15 = 45 milta hai, aur yahi jawab hai.

**Kyun ye example?** Mehngi kharid jeet jaati hai, isliye kharidne ka din chunte waqt kiraya bhi shamil karna padta hai.

### Brute force

Kaafi door wale har do dino ka joda try karo. 100000 dino me ye karib 5 billion jode hain.

### Optimal

Profit ko `(price[j] - c × j) - (price[i] - c × i)` likho. Har bechne ke din `j` ke liye pehla bracket fix hai, to `j - d` tak ke dino me sabse chhota doosra bracket chahiye. `j` ek badhta hai to theek ek naya din allowed hota hai. Use sabse chhoti value me jodo aur bikri test karo.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-godown-best-trade-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: saare pichhle dino ka sabse sasta price rakhna. Isse kaccha crate bik jaata hai aur kiraya bhi bhool jaata hai.

**Jode wale formula ko i wale aur j wale hisse me todo.**
