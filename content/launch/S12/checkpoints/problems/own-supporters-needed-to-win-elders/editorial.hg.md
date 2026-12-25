## Samasya

**Har buzurg range aur target ke liye sabse kam apne samarthak batao jinse candidate target tak pahunche.**

```text
Input        Output
5 3          2
5 2 9 1 20   15
1 4 15       3
5 5 15
1 5 30
```

`x = 2` par buzurg 1 se 4 ke values 1, 2, 5 aur 9 ek-ek karke judte hain aur 19 ho jaata hai. `x = 1` par total 4 par ruk jaata hai, 5 wale buzurg se neeche.

## Samasya samjho

- Koi bhi kram chalta hai, to kam anuyayi se shuru karna hamesha best hai.
- Target agle buzurg ke anuyayiyon se chhota ho sakta hai.
- `x` ko ek badhane se baad ka har total ek badhta hai.

> **Note:** Aakhri baat ki wajah se kami seedha `x` me jud jaati hai aur kuch dobara nahi karna padta.

## Hal tak pahuncho

### Example 1: target se neeche ek gap

Buzurg 2, 3, 20 aur target 12 lo. 0 par 2 wale ko `x = 2` chahiye, phir 4 se 3 wala judta hai aur 7 hota hai. 20 wala target se upar hai, to 5 aur jodo. Jawab 7 hai.

**Kyun ye example?** Isse dikhta hai ki badhotri target par ruk jaati hai.

### Brute force

Har sawaal me range sort karke chalo. Ye sahi hai par crore-on steps maangta hai.

### Optimal

Values ko bits ki ginti se 30 groups me baanto. Groups chhote se bade lo. Agar total us group ke range wale sabse chhote value se kam hai, to total (aur `x`) ko us value ya target tak badhao. Us sabse chhote buzurg ke judte hi total group ki nichli seema ka kam se kam dugna ho jaata hai, jo group ke har value se zyada hai, to sab judte hain. Har group me sirf range minimum aur range sum chahiye: prefix counts, prefix sums aur sparse table rakho.

## Code likho

Input padho, `fewestOwn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:own-supporters-needed-to-win-e-run]]

Time complexity O(30 (n + q) + n log n) hai aur extra space O(30 n) hai.

Aam galti: target chhota hone par bhi `x` ko agle buzurg ke anuyayiyon tak badhana.

**Jab ek value jodne se total kam se kam dugna ho, to poora bit group ek step me le sakte ho.**
