## Samasya

**Nested slip ka bill nikaalo jisme 3 ya zyada parts wale combo ka sabse sasta part free hai.**

```text
Input           Output
10+(30+20+50)   90
```

Combo `(30+20+50)` me teen parts hain, to 20 free hai aur wo 80 ka hai. Bahar koi offer nahi, to bill 10 + 80 = 90.

## Samasya samjho

- Part ek price ya ek combo hota hai, apni copies `k` ke saath.
- Free part uske `k` aur andar ke offers ke baad wale price se chuna jaata hai.
- Poori slip par offer kabhi nahi lagta.

> **Note:** Combo ka price tabhi pata chalta hai jab wo poora ho jaye, aur uske andar aur combos ho sakte hain. Isliye sabse andar wala pehle price hota hai.

## Hal tak pahuncho

### Example 1: copies jo sabse sasta part badal deti hain

`(3*5+12+20)` lo. Parts 15, 12 aur 20 hain. Sabse sasta 12 hai, slip me likha 5 nahi. To 12 free hai aur combo 35 ka hai.

**Kyun ye example?** Isse dikhta hai ki free part copies ginne ke baad chuna jaata hai.

### Brute force

Bina andar wale combo ka combo dhundo, use price se badlo, aur dohrao. Lagbhag 25000 nested combos par har khoj lambe text par dobara chalti hai, jo bahut slow hai.

### Optimal

Slip ko left se right ek baar padho. Abhi ke level ka sum, parts ki ginti, sabse chhota part aur ruka hua `k` rakho. `(` par inhe stack me daalo aur naye se shuru karo. `)` par combo price nikaalo, upar wala level pop karo aur price ko ek part ki tarah jodo. Koi part do baar nahi dekha jaata.

## Code likho

Input padho, `billTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:combo-bill-one-part-free-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse sasta part chunne ke baad `k` lagana, ya 2 parts ya poori slip ko offer dena.

**Nesting me stack par har level ki sirf zaroori summary rakho.**
