## Samasya

**Keys ke aise ordered pairs gino jinme pehli key doosri ka number dikha sake.**

```text
Input     Output
7 4       5
2 3 6 4
```

Keys 2 aur 4 dono codes 1, 2, 4 dikhati hain, to ek doosre ki nakal karti hain. Key 3 saare chheh codes dikhati hai aur baaki teeno ki nakal karti hai. Key 6 sirf 1 aur 6 dikhati hai aur kisi ki nakal nahi karti. Total 5.

## Samasya samjho

- Number `a` wali key theek `a` ki powers modulo `p` dikha sakti hai, 1 se shuru karke.
- Pair ordered hai: `(i, j)` aur `(j, i)` do alag pairs hain.
- Ek key ho to koi pair nahi, jawab 0 hai.

> **Note:** Screen ke wapas 1 par aane tak jitni baar dabana padta hai, use key ka order kehte hain.

## Hal tak pahuncho

### Example 1: modulo 13 me teen circle lengths

`p = 13` aur keys 12, 3, 5 lo. Inke orders 2, 3 aur 4 hain. Sirf 2, 4 ko divide karta hai, to key 5, key 12 ki nakal kar sakti hai. Aur koi order kisi ko divide nahi karta, jawab 1 hai.

**Kyun ye example?** Order 2 aur 3 dono 4 se chhote hain, phir bhi sirf ek use divide karta hai. Chhota hona kaafi nahi hai.

### Brute force

Har key ke saare codes likho aur baaki keys ko unme check karo. Ek circle me karib 10^9 codes ho sakte hain, to ye bahut slow hai.

### Optimal

Prime modulo me nonzero numbers ek generator ki powers hote hain, yaani cyclic group. Cyclic group me `p - 1` ko divide karne wale har size ka theek ek subgroup hota hai. Isliye `b`, `a` ki power tabhi hai jab `b` ka order, `a` ke order ko divide kare. Kitni baar dabana hai ye jaanne ki zaroorat hi nahi. Har order `p - 1` se shuru karo aur jab tak power 1 rahe prime factors hatao. Phir barabar orders group karo, aise groups zyada se zyada karib 1344 hain.

## Code likho

Input padho, `countCopies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-keys-that-copy-other-run]]

Time complexity O(√p + n · log² p + D²), D is the number of divisors of p - 1 hai aur extra space O(n + D) hai.

Aam galti: har prime ko sirf ek baar hatana. Jab koi prime `p - 1` ko kai baar divide karta hai, to use baar baar hatana padta hai.

**Cyclic group me "pahunch sakte hain" ka matlab bas orders ki divisibility hai.**
