## Samasya

**Raaste ka ek kasba muft ho to sabse sasti yatra nikaalo.**

```text
Input   Output
2 3     10
2 9 3
4 6 5
```

Raasta 2, 9, 3, 5 me 9 muft karke 10 lagte hain. 2, 4, 6, 5 coupon se pehle sasta hai, par coupon ke baad 11 ka padta hai.

## Samasya samjho

- Pehle aur aakhri kasbe ka toll bhi lagta hai.
- Coupon sirf ek kasbe me chalta hai.
- Raasta aur coupon wala kasba saath me chunte hain.

> **Note:** Coupon ke saath best raasta, bina coupon wale best raaste se alag ho sakta hai.

## Hal tak pahuncho

### Example 1: mehenga kasba bhi faayde ka

Ek row `5 8 2` lo. Unused kharch 5, 13, 15. Used kharch pehle kasbe par 0, phir min(0 + 8, 5) = 5, phir min(5 + 2, 13) = 7. Jawab 7, coupon 8 par.

**Kyun ye example?** Isse dikhta hai ki coupon yahan lagao ya pehle, ye choice kaise hoti hai.

### Brute force

Har raasta banao aur uska sabse bada toll ghatao. 300 by 300 map par raaste 10 ki power 170 se zyada hain.

### Optimal

Har kasbe ke do kharch rakho. `keep` coupon bache hone par sabse sasta: toll + upar ya baayein ke chhote `keep`. `used` me toll + padosi ka `used`, ya is toll ko chhodkar padosi ka `keep`, jo chhota ho. Dono ke liye ek-ek array, row by row. Jawab aakhri kasbe ka `used`, kyunki coupon lagane se kharch kabhi badhta nahi.

## Code likho

Input padho, `cheapestWithPass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:yatra-tolls-with-one-free-pass-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: pehle raasta chunna aur coupon baad me lagana.

**Path me ek extra choice, har cell par ek extra state ban jaati hai.**
