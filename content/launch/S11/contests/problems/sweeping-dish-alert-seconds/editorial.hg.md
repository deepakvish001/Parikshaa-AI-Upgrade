## Samasya

**T se chhote wo seconds gino jab dish kisi watched direction par ho.**

```text
Input         Output
11 3 1 0 12   4
3
4 7 9
```

Dish paanch directions ke loop me ghoomta hai. Do watched directions us par hain aur baarah seconds me har ek do baar milti hai.

## Samasya samjho

- Agli direction sirf abhi wali direction par depend karti hai.
- Jab `a` `0` nahi hai, to rule ulta chalaya ja sakta hai, isliye poora raasta `x0` se shuru hone wala ek loop hai.
- Jo direction loop par nahi hai wo kuch nahi jodti.

> **Note:** Sirf `a = 0` me start loop ka hissa nahi hota.

## Hal tak pahuncho

### Example 1: ek chhota loop

p = 7, a = 2, b = 0 aur x0 = 1 lo. Dish 1, 2, 4 par jaata hai aur dohraata hai, to loop ki length 3 hai. Direction 4 pehli baar second 2 par milti hai. T = 10 seconds me wo 2, 5 aur 8 par milti hai, yaani 3 alerts. Direction 3 loop par nahi hai.

**Kyun ye example?** Isse dikhta hai ki loop p - 1 se bahut chhota ho sakta hai, to length nikaalni padti hai.

### Brute force

Direction repeat hone tak second dar second chalo, phir loop se gino. Ek loop karib 10^9 lamba ho sakta hai, jo bahut slow hai aur bahut memory leta hai.

### Optimal

a = 0 aur a = 1 seedhe solve karo. Warna f wo value lo jise rule fixed rakhta hai. Doori x - f har second a se guna hoti hai. Agar x0 = f hai to dish hilta hi nahi. Warna loop length r sabse chhoti power hai jisme a^r = 1; p - 1 ko uske prime factors se tab tak divide karo jab tak power 1 rahe. Watched direction ka pehla second wo exponent t hai jisme a^t uski shift aur scale ki hui value ke barabar ho. a^0 se a^(B-1) ek baar store karo. Har direction ko a^(-B) se guna karte raho jab tak wo table me na mile. B ko sqrt(r k) ke paas rakhne par dono hisse karib 10^6 ke hote hain. Phir t < T ho to direction (T - 1 - t) / r + 1 jodti hai.

## Code likho

Input padho, `countAlerts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweeping-dish-alert-seconds-run]]

Time complexity O(sqrt(p · k) + sqrt(p)) hai aur extra space O(sqrt(p · k)) hai.

Aam galti: loop length ko p - 1 maan lena.

**Ek saanjhi table se bahut saare targets saste ho jaate hain.**
