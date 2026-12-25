## Samasya

**Kaunsa comparator parcels ko chaar rules wale order mein lagata hai?**

```text
Input             Output
5                 6
add 4 pune 2 30   9
add 9 agra 2 80   4
add 6 kota 1 50
send
send
```

Parcel 6 sabse urgent hai, wo pehle jaata hai. Parcels 9 aur 4 ki priority 2 hai, aur `agra`, `pune` se pehle aata hai, to agla 9 jaata hai aur 4 bach jaata hai.

## Samasya samjho

- Baad wala rule tabhi dekha jaata hai jab pehle wale saare barabar hon.
- `TreeSet` tumhara comparator order ke liye bhi use karta hai aur ye tay karne ke liye bhi ki do parcels ek hi hain ya nahi.

> **Note:** do alag parcels priority, city aur weight mein barabar ho sakte hain.

## Hal tak pahuncho

### Example 1: ek ke baad ek teen keys

`(2, surat, 4)` aur `(2, puri, 90)` lo. Priority barabar hai, to city dekho: `puri`, `surat` se pehle hai, aur weight padha hi nahi jaata. `(2, puri, 15)` ke saamne city bhi tie hai, to weight 15, 90 se pehle jaata hai.

**Kyun ye example?** baad wali key sirf tie ke baad matter karti hai, chahe uska fark kitna bhi bada ho.

### Brute force

List rakho aur har send par sabse achhe parcel ke liye poori list dekho. 20000 commands mein ye 100 million comparisons tak ja sakta hai.

### Optimal

`Comparator.comparingInt(Parcel::priority)` pehla rule banata hai. Har `thenComparing` ya `thenComparingInt` use wrap karta hai aur tabhi poocha jaata hai jab pehle sab ne 0 diya ho. `TreeSet` parcels ko isi order mein sorted rakhta hai, to add aur `pollFirst` log n lete hain. Aakhri key, unique `id`, pakka karti hai ki koi do parcels 0 na dein.

## Code likho

Input padho, `dispatchOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: weight par ruk jaana. Tab `TreeSet` chupchaap us parcel ko mana kar deta hai jo teeno keys mein kisi waiting parcel ke barabar ho.

**Keys ko order mein chain karo, aur ant mein ek unique key rakho.**
