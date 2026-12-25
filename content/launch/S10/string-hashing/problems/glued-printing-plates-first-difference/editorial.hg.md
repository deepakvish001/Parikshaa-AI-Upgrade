## Samasya

**Do plates ke liye wo pehli position batao jahan texts alag hain, ya bolo ki barabar hain.**

```text
Input   Output
5 3     2
C ab    4
C a     0
G 1 2
G 2 1
G 3 4
3 4
3 5
5 5
```

`aba` aur `aab` me sirf `a` common hai, to position 2 par alag hain. `aba` poora `abaaab` ki shuruaat me hai, to jawab uski length plus 1 hai.

## Samasya samjho

- Glued plate ka text do pehle wale texts ek ke baad ek hai.
- Lengths `10^18` tak jaati hain, to text ban nahi sakta.
- Alag tareeke se bani do plates ka text same ho sakta hai.

> **Note:** Lengths aur jawab ke liye 64-bit lo.

## Hal tak pahuncho

### Example 1: ek chhota glued joda

Plate 1 `ca` ho, plate 2 `t`, plate 3 me 1 phir 2, aur plate 4 me 1 phir 1. Unke texts `cat` aur `caca` hain. Chhote me 3 letters hain. Pehle 2 letters milte hain, pehle 3 nahi, to jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki sirf shuruaat ke hash chahiye, poora text kabhi nahi.

### Brute force

Dono texts banao aur saath saath chalo. `10^18` letters wala text kisi memory me nahi aata.

### Optimal

Har plate ki length, hash aur base ki power length tak rakho. Glued plate ke liye teeno dono parts se nikal aate hain. Pehle `k` letters ke hash ke liye plate se shuru karo. `k` left part me aata ho to left jao. Warna poora left part jodo, `k` ghatao, aur right jao. Cast word par uska prefix hash lo. Do plates ke pehle `mid` letters tab barabar hain jab ye hash barabar hon. Sabse bada aisa `mid` binary search se nikaalo; jawab usse ek zyada hai. Pehle barabar length aur barabar hash check karke 0 print karo.

## Code likho

Input padho, `firstDifferences` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glued-printing-plates-first-di-run]]

Time complexity O(q · m · 60) hai aur extra space O(m + total word length) hai.

Aam galti: `2^64` par overflow wala hash. Glued plates theek wahi strings bana sakti hain jo wahan collide karti hain.

**Hash bhi text ki tarah juda ja sakta hai, to text chahiye hi nahi.**
