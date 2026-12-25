## Samasya

**Ek kharid aur ek bikri se sabse bada profit nikalo, jo kam se kam d din door hon, aur har din ka kiraya lagta ho.**

```text
Input          Output
6 2 1          5
5 2 9 4 8 11
```

Din 2 par 2 me kharid kar din 6 par 11 me bechne me 4 din ka kiraya lagta hai, to profit 5 hai. Din 4 par 4 me kharid kar din 6 par bechne me 2 din ka kiraya lagta hai, to profit phir 5 hai. Koi allowed trade isse behtar nahi.

## Samasya samjho

- Trade tabhi allowed hai jab `j - i ≥ d` ho.
- Kiraya dono dino ke beech ke dino ka lagta hai, poori list ke dino ka nahi.
- Trade na karna allowed hai, to jawab kabhi negative nahi hota.

> **Note:** Sabse sasta price hamesha best kharid nahi hota. Purane saste din ne zyada kiraya diya hota hai.

## Hal tak pahuncho

### Example 1: ek purana sasta din aur ek naya

Prices 1, 100, 90, 95, 130 lo, d = 1 aur kiraya 10. Din 1 par 1 me kharid kar din 5 par bechne se 130 - 1 - 40 = 89 milta hai. Din 2 par bechne se bhi 100 - 1 - 10 = 89. Baad me 90 me kharidne se sirf 30 milta hai.

**Kyun ye example?** Isse dikhta hai ki kharidne ka din chunte waqt kiraya bhi shamil karna padta hai.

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
