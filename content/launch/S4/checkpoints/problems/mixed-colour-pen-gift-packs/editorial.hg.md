## Samasya

**Alag rang ke `k` pen wale zyada se zyada packs banao.**

```text
Input      Output
4 3        8
17 5 8 4
```

Stocks 17, 5, 8 aur 4 aur `k` = 3 par 8 packs chalte hain aur 9 nahi. 17 pen wala rang har pack ko sirf ek pen de sakta hai.

## Samasya samjho

- Pack me ek rang ke do pen kabhi nahi hote.
- Pen bach sakte hain.
- `k` se kam rang hon to jawab 0 hai.

> **Note:** Kul pen divided by `k` sirf upar ki limit hai.

## Hal tak pahuncho

### Example 1: ek rang bahut zyada

`k` = 2 aur stocks 20, 3, 2 lo. 5 packs ke liye kaam ke pen 5 + 3 + 2 = 10 hain, aur 10 chahiye, to chalta hai. 6 packs ke liye 6 + 3 + 2 = 11 hain, aur 12 chahiye. Jawab 5 hai, halanki sirf ginti se 25 pen 12 packs bhar sakte the.

**Kyun ye example?** Isse dikhta hai ki bade stock ko packs ki ginti tak kaatna kyun zaroori hai.

### Brute force

1, 2, 3, ... packs try karo aur har ek check karo. Jawab `5 · 10^13` ke paas ho sakta hai, to ye namumkin hai.

### Optimal

`p` packs ke liye ek rang zyada se zyada `p` baar use ho sakta hai. To wo `min(stock, p)` pen deta hai. Ye pen `p` packs tabhi bharte hain jab inka sum kam se kam `p · k` ho: unhe rang dar rang packs me ghoomte hue rakho, kisi pack me ek rang do baar nahi aata. `p` chalta hai to har chhoti ginti bhi chalti hai, to 0 aur `total / k` ke beech `p` par binary search karo. 64-bit sum lo.

## Code likho

Input padho, `mostPacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mixed-colour-pen-gift-packs-run]]

Time complexity O(n log(total / k)) hai aur extra space O(1) hai.

Aam galti: jawab `total / k` dena, jisse ek pack me ek rang ke do pen aa jaate hain.

**Poochho "kya p bana sakta hoon?" aur har type ko p par kaat do.**
