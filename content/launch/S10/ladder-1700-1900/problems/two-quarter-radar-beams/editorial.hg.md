## Samasya

**Do chauthai-circle beams se sabse zyada priority cover karo.**

```text
Input     Output
5         10
3 1 4
1 2 1
-3 1 2
-3 -1 2
-2 -3 1
```

Planes do groups me hain, har ek 90 degree ke andar, to dono beams milkar poore 10 le leti hain.

## Samasya samjho

- Plane ki sirf direction maayne rakhti hai, doori nahi.
- Ek direction ke planes hamesha saath cover hote hain.
- Beam ko tab tak ghuma sakte hain jab tak pehla kinara kisi plane par na aa jaye, bina koi khoye.

> **Note:** Dono beams ka alag hona zaroori nahi, par plane ko do baar ginna mana hai.

## Hal tak pahuncho

### Example 1: greedy ke liye trap

0, 60, 120 aur 180 degree par weights 2, 3, 3, 2 lo. Best akeli beam 60 aur 120 leti hai, total 6, aur phir sirf 2 aur aata hai. 0 aur 60, aur 120 aur 180 par do beams poore 10 le leti hain.

**Kyun ye example?** Isse dikhta hai ki pehli beam doosri ke saath milkar chunni padti hai.

### Brute force

Do shuru wale kinaron ke liye plane directions ki har jodi aazmao aur union gino. Ye cubic hai.

### Optimal

Alag directions sort karo aur integer cross aur dot products se two pointers chalakar har window ka ant nikaalo. Ek beam ko poori window par fix karo. Doosri bache hue arc me rehti hai. Arc ke andar khatam hone wali windows ka poora weight hai, aur sliding maximum best deta hai. Bahar nikalne wali windows arc ke ant par katti hain, aur sabse pehli sabse badi hai. Saare borders sirf aage badhte hain.

## Code likho

Input padho, `bestTwoBeams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-quarter-radar-beams-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Pehle best beam lena aur phir bache hue me best.

**Circle par do windows ke liye ek fix karo aur line solve karo.**
