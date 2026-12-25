## Samasya

**1 se n tak wo numbers gino jinhe a aur b dono divide karte hain.**

```text
Input       Output
200 18 30   2
```

18 aur 30 dono se divide hone wala pehla number 90 hai. Agla 180 hai. Uske baad 270 hai, jo 200 se bada hai. To jawab 2 hai.

## Samasya samjho

- `n` notebooks ki ginti hai.
- `a` se star stickers tay hote hain aur `b` se moon stickers.
- Dono stickers wali notebook ka number dono se divide hota hai.

> **Note:** `n` sau crore tak ja sakta hai, isliye har notebook ko ek ek karke check karna slow hai.

## Hal tak pahuncho

### Example 1: do chhote numbers jinka common divisor hai

`n = 30`, `a = 4` aur `b = 6` lo. Star wale numbers 4, 8, 12, 16, 20, 24 aur 28 hain. Moon wale 6, 12, 18, 24 aur 30 hain. Dono lists me sirf 12 aur 24 hain. Lcm 12 hai aur `30 // 12` hota hai 2.

**Kyun ye example?** Yahan `a * b` 24 hai, jisse sirf 1 milta, isliye common divisor zaroori hai.

### Brute force

`n` tak `a` ke har multiple par jao aur dekho ki `b` use divide karta hai ya nahi. `a = 1` aur bade `n` par ye bahut slow hai.

### Optimal

Jise dono divide karte hain wo unke lcm ka multiple hota hai, aur lcm ka har multiple chalta hai. Baar baar remainder lekar gcd nikaalo, phir `lcm = a // gcd * b`. `n` tak lcm ke multiples `n // lcm` hain.

## Code likho

Input padho, `bothStickers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:both-stickers-on-one-notebook-run]]

Time complexity O(log min(a, b)) hai aur extra space O(1) hai.

Aam galti: `a * b` ko lcm maan lena. Ye tabhi sahi hai jab `a` aur `b` ka koi common divisor na ho.

**Dono shart saath me matlab lcm ke multiples.**
