## Samasya

**Ek word aur do numbers se bane labels ko order mein kaise lagayein?**

```text
Input                               Output
1                                   ART-4-1 ART-4-3 SCI-1-7 SCI-2-5
4 SCI-2-5 ART-4-1 SCI-1-7 ART-4-3
```

`ART`, `SCI` se pehle aata hai. `ART` mein rack 4 dono ki hai, to slot 1, slot 3 se pehle. `SCI` mein rack 1, rack 2 se pehle.

## Samasya samjho

- Ek label mein teen baatein hain, aur har ek ko apna column chahiye.
- Rack aur slot numbers hain, chahe wo text ke andar aaye hon.

> **Note:** split ke baad naye columns abhi bhi text hi hote hain.

## Hal tak pahuncho

### Example 1: ek section ki do racks

`GEO-12-1` aur `GEO-3-8` lo. Text ki tarah `1`, `3` se chhota hai, to `GEO-12-1` pehle aa jaata. Split karo: rows (`GEO`, `12`, `1`) aur (`GEO`, `3`, `8`) banti hain. Aakhri do columns ko integer banao. Ab 3, 12 se chhota hai, to `GEO-3-8` pehle aata hai.

**Kyun ye example?** order sirf isliye badla kyunki racks numbers ban gaye.

### Brute force

Bache hue labels mein se baar baar sabse chhota dhoondo, compare karte waqt split karke. Jawab sahi hai, par `20000` labels par lagbhag bees crore comparisons hote hain.

### Optimal

`s.str.split("-", expand=True)` chalao: ye har tukde ke liye ek column wala frame deta hai. Columns ko naam do, `rack` aur `slot` ko `astype(int)` se badlo, aur section, rack, slot par `sort_values` karo. Frame mein purane row numbers rehte hain, isliye uska sorted index pehli series se labels shelf order mein uthata hai. Khaali list turant return hoti hai, kyunki kuch na ho to naam dene ke liye columns bante hi nahi.

## Code likho

Input padho, `shelf_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: labels ya tukdon ko text ki tarah sort karna, jahan `10`, `2` se pehle aata hai.

**Pehle split, phir numbers convert, phir sort.**
