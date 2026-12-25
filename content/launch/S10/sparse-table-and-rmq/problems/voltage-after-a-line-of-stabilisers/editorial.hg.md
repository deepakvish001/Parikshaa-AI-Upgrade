## Samasya

**Har test me batao ki boxes l se r tak kram se guzarne ke baad voltage kya hai.**

```text
Input        Output
4 4          230
20 200 240   220
-5 210 230   110
10 0 500     225
0 220 225
1 2 230
1 4 150
3 3 100
2 4 300
```

Pehle test me box 1 se 240 aata hai aur box 2 use 230 kar deta hai.

## Samasya samjho

- Har box `d` jodta hai aur phir result ko `lo` aur `hi` ke beech rakhta hai.
- Boxes kram se lagte hain, aur har ek theek ek baar.

> **Note:** Minimum do baar lene se kuch nahi bigadta, par box do baar lagane se jawab badal jaata hai.

## Hal tak pahuncho

### Example 1: do boxes ko ek banana

Box (5, 0, 10) phir box (3, 0, 12) lo. Dono mil kar 8 jodte hain. Pehle ki limits 0 aur 10 doosre se guzar kar 3 aur 12 banti hain. To joda hua box (8, 3, 12) hai.

**Kyun ye example?** Isse dikhta hai ki jodi phir usi tarah ka box hai.

### Brute force

Voltage ko har box se guzaaro. 30000 lambe tests par ye 900 million steps hai.

### Optimal

Box ke baad box bhi ek box hai. Uska `d` `d1 + d2` hai. Uski limits `lo1 + d2` aur `hi1 + d2` hain, dono ko `lo2` aur `hi2` ke beech laakar. `2^k` length ke har block ke joined box ki table banao. Test me length `r - l + 1` ko powers of two me todo, aur wo blocks left se right lagao. Ye overlap nahi karte, aur zyada se zyada 15 hote hain.

## Code likho

Input padho, `finalVoltage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:voltage-after-a-line-of-stabil-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: range minimum ki tarah do overlapping blocks se range dhakna.

**Sparse table me functions bhi rakh sakte ho, par tab blocks overlap nahi hone chahiye.**
