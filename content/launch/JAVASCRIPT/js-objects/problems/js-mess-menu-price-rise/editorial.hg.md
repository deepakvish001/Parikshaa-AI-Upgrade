## Samasya

**Object ki badli aur filter ki hui copy kaise banate ho?**

```text
Input     Output
3 5 30    poha 25
poha 20   chai 15
dosa 30   old 60
chai 10
```

Badhe hue prices poha 25, dosa 35 aur chai 15 hain. Cap 30 hai, isliye dosa hat gaya. Purana menu chheda nahi gaya, to uska total 20, 30 aur 10 ka jod hai.

## Samasya samjho

- Cap naye price par lagta hai, aur cap ke barabar price rehta hai.
- Aakhri line saabit karti hai ki purana menu nahi badla.

> **Note:** `menu[name]` mein likhne se caller ka object badalta hai, kyunki function ko copy nahi, wahi object milta hai.

## Hal tak pahuncho

### Example 1: do snacks wala menu

`{ samosa: 12, lassi: 30 }` lo, rise 3 aur cap 20. `Object.entries` `["samosa", 12]` aur `["lassi", 30]` deta hai. Map se `["samosa", 15]` aur `["lassi", 33]` bante hain. Filter sirf samosa rakhta hai, aur `Object.fromEntries` `{ samosa: 15 }` deta hai. Asli object mein ab bhi 12 aur 30 hain.

**Kyun ye example?** ek dish rehti hai aur ek jaati hai, aur purane prices bache hue dikhte hain.

### Brute force

Khaali object se shuru karo aur menu ki keys par loop chalao. Har ek ka naya price nikalo aur fit ho to copy karo. Ye O(n) aur sahi hai, bas lines zyada hain aur galti ki jagah bhi.

### Optimal

Object ke paas `map` ya `filter` nahi, par array ke paas hain. `Object.entries` object ko key order mein pairs ka array banata hai, array methods kaam karte hain, aur `Object.fromEntries` pairs ko usi order wala naya object banata hai.

## Code likho

Input padho, `newMenu` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: purane menu ke andar hi price badha dena, jisse caller ka zaroori data badal jaata hai.

**Object se pairs banao, pairs par kaam karo, aur naye object mein lautao.**
