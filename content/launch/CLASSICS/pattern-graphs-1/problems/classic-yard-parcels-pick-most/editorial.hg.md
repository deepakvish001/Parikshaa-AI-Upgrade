## Samasya

**Sharing rule ke saath ek ek karke zyada se zyada kitne parcels uth sakte hain, ye batao.**

```text
Input   Output
5       3
1 1
1 2
2 2
3 4
3 5
```

Parcels `1 1`, `1 2` aur `2 2` row 1 aur column 2 ke zariye jude hain. Parcels `3 4` aur `3 5` row 3 share karte hain. Do groups hain to do parcels farsh par bachte hain.

## Samasya samjho

- Row ya column share karne se do parcels jud jaate hain.
- Link kai parcels se hokar ja sakta hai, aur group banta hai.
- Group ka aakhri parcel kabhi nahi uth sakta.

> **Note:** Apni row aur column me akela parcel apna khud ka group hai aur bachta hai. To sirf groups ki ginti chahiye, order nahi.

## Hal tak pahuncho

### Example 1: parcels ki mudi hui line

Parcels `2 2`, `2 6` aur `7 6` par rakho. Pehle do row 2 share karte hain aur aakhri do column 6, to teeno ek group hain. Pehle `2 2` uthao, phir `7 6`. Ek parcel bachta hai, to jawab 2 hai.

**Kyun ye example?** Dono sire wale parcels kuch share nahi karte, phir bhi ek hi group me hain.

### Brute force

Abhi uth sakne wala har parcel try karo aur baaki solve karo, har parcel set yaad rakhte hue. Sets 2 ki power `n` hain, to ye sirf karib 20 parcels tak chalta hai.

### Optimal

Ek group ke andar kisi ek parcel se links ka tree banao. Pehle leaves uthane par har baar ek saathi bacha rehta hai, to sirf root bachta hai. Doosre group ka parcel kabhi madad nahi kar sakta. Isliye jawab `n` minus groups hai. Groups ke liye har row aur har column ka node banao aur har parcel ke dono nodes jodo. Row aur column nodes ko alag rakho, chahe numbers barabar hon.

## Code likho

Input padho, `mostRemovable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-yard-parcels-pick-most-run]]

Time complexity O(n · α(n)) hai aur extra space O(n) hai.

Aam galti: rows aur columns ke raw numbers ek saath use karna, jisse row 5 aur column 5 mil jaate hain.

**Har group ek ko chhod kar sab de deta hai.**
