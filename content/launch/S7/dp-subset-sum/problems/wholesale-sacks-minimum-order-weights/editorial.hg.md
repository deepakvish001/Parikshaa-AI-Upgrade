## Samasya

**1 se `m` tak wo weight gino jo ek order ke ho sakte hain, jab har kind chhodi jaaye ya `lo` se `hi` baar mangayi jaaye.**

```text
Input   Output
4 20    10
3 2 3
5 1 1
4 3 3
7 2 5
```

3 kg (2 ya 3 boriyan), 5 kg (1), 4 kg (3) aur 7 kg (2 se 5) se 20 tak das weight bante hain.

## Samasya samjho

- Minimum hone par bhi kind ko chhod sakte ho.
- Use karo to boriyan kam se kam `lo` aur zyada se zyada `hi` hon.
- Alag orders ka ek hi weight ek baar gino.

> **Note:** Minimum hi aam trick ko rokta hai. Kind ko zero se ek ek bori karke nahi bana sakte.

## Hal tak pahuncho

### Example 1: gap wali ek kind

m = 16 aur 3 kg ki ek kind, 2 se 4 boriyan. Weight 6, 9 aur 12 bante hain, jawab 3. Ab 5 kg ki theek 1 bori wali kind jodo: 5, 11, 14 aur 17 naye hain, par 17 16 se bada hai. Jawab 6 hai.

**Kyun ye example?** Isse dikhta hai ki minimum ki wajah se akela 3 kg yahan nahi banta.

### Brute force

Har possible weight par boriyon ki har ginti try karo. `m` 100000 ho to ek kind 10^10 steps le sakti hai.

### Optimal

Ab tak ke kinds ke liye haan ya na ki row rakho. `x` weight wali agli kind me `s` possible hai agar pehle se tha, ya `s - a·x`, ..., `s - b·x` me se koi tha, jahan `a` aur `b` limits hain. In sab ka `x` se remainder ek hai. Us chain par chalo aur window ke andar kitni purani values haan hain, ginte raho: har step par ek andar aati hai, ek bahar jaati hai. Har kind `m` steps leti hai. Python me bit set ko doubling shifts se bhi kar sakte ho.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wholesale-sacks-minimum-order-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: window me nayi row padhna, jisse ek hi kind do baar lag jaati hai.

**Allowed ginti ka block har remainder par sliding window ban jata hai.**
