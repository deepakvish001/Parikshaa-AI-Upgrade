## Samasya

**Purane array ko chhede bina numbers ko value se sort kaise karte hain?**

```text
Input     Output
4         2 2 7 9
7 2 9 2   7 2 9 2
```

Chaar numbers badhte order mein aate hain, dohraya hua `2` bhi, aur notebook jaisi likhi thi waisi print hoti hai.

## Samasya samjho

- Pehli output line tumhara naya array hai.
- Doosri line purana array dikhati hai, isliye wahin sort karna pakda jaata hai.

> **Note:** default sort pehle har number ko text banata hai.

## Hal tak pahuncho

### Example 1: alag lambai ke numbers

`30 4 100` lo. Text mein `100`, `30` se pehle aata hai kyunki `1`, `3` se pehle hai, to default `100 30 4` deta hai. `(a, b) => a - b` mein `4` aur `30` ka jawab negative hai, to `4` pehle, aur result `4 30 100`.

**Kyun ye example?** numbers ek, do aur teen digits ke hain, jahan text order aur value order alag hote hain.

### Brute force

Har value gino aur `-100000` se `100000` tak range par chalo. Range chhoti hai isliye chalta hai, par code bahut zyada hai.

### Optimal

`[...points]` se copy karo, phir `sort` ko `(a, b) => a - b` do. Negative result `a` ko pehle rakhta hai, positive `b` ko, aur zero unhe waise hi chhodta hai.

## Code likho

Input padho, `lowToHigh` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `a > b` return karna: true aur false 1 aur 0 ban jaate hain, to function kabhi nahi kehta ki `a` pehle aaye.

**Numbers ko compare function chahiye, aur `sort` diye hue array ko hi badalta hai.**
