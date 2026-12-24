## Samasya

**Chalne ke kram me halts chuno jahan har chadhai `lo` aur `hi` ke beech ho.**

```text
Input               Output
6 2 4               3
10 11 13 20 16 17
```

Chadhai 2 se 4 ke saath halts 10, 13, 17 chalte hain. Koi chaar campsites nahi chalte.

## Samasya samjho

- Halts chalne ka kram rakhte hain.
- Padosi halts ki chadhai ki neeche aur upar dono hadd hai.
- Sirf halts ki ginti print hoti hai.

> **Note:** Girta ya barabar step kabhi allowed nahi, kyunki `lo` kam se kam 1 hai.

## Hal tak pahuncho

### Example 1: chhota end hamesha best nahi

Chadhai 4 se 5 aur heights 1, 2, 7, 11 lo. Height 7, 2 ke baad aa sakti hai (chadhai 5) aur 2 paati hai. Height 11, 7 ke baad (chadhai 4) aakar 3 banati hai.

**Kyun ye example?** Kisi length ka sabse chhota end kaafi nahi: ho sakta hai ki ek uncha end hi itna paas ho.

### Brute force

Har campsite ko saare pehle walon se milaao. 100000 campsites par karib 5 billion checks.

### Optimal

Height `x` wala halt sirf `x - hi` se `x - lo` tak ki heights ke baad aa sakta hai, aur unme sabse lambi chain chahta hai. Alag heights sort karo aur un par best lengths ka segment tree rakho. Har campsite ek range maximum poochhta hai aur phir apni height update karta hai. Dono `O(log n)` me.

## Code likho

Input padho, `mostHalts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:campsite-hops-within-a-gain-ra-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: smallest ends wali list use karna. Bade step ki hadd ho to wo zaroori ends phenk deti hai.

**Jab pichhli value ek range me honi ho, to range maximum poochho.**
