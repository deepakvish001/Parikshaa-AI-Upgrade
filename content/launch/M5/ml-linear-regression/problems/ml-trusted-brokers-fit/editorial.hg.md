## Samasya

**Rent aise fit karo ki har row utna gine jitna uske broker par trust hai, phir dikhao ki har broker fit se kitna door hai.**

```text
Input      Output
1          16.000000000 2.000000000
4 1 2      -6.000000000 2.000000000
1 3
0 0 10.0
0 2 14.0
1 0 18.0
1 2 22.0
```

Dono brokers parallel lines dete hain jo 10 aur 18 se shuru hoti hain. Trust 1 aur 3 se shuruaat 16 par aati hai, isliye averages -6 aur 2 hain.

## Samasya samjho

- Trust broker ka hota hai, isliye har row ke liye use ek baar dekhna padta hai.
- Trust 0 wali rows weights ko nahi chhooti, par unka leftover phir bhi banta hai.
- Ant ke averages seedhe hain, unme trust nahi lagta.

> **Note:** Weights ke liye sirf trusts ka ratio maayne rakhta hai. Trust 1 aur 3 wahi line deta hai jo 2 aur 6.

## Hal tak pahuncho

### Example 1: line ki jagah ek number

Do brokers ek hi flat ka rent 100 aur 160 batate hain, trust 4 aur 1 hai. Sabse achha ek number (4 * 100 + 1 * 160) / 5 = 112 hai. Trust se hi guna karne par wazan 16 aur 1 ho jaata aur jawab lagbhag 103.5 aata.

**Kyun ye example?** Isse ek hi division mein dikh jaata hai ki square root kyun chahiye.

### Brute force

Har row ko utni baar likho jitna uska trust hai aur aam tareeke se fit karo. Trust 0.25 par ye ho hi nahi sakta, aur 20,000 rows par trust 100 ho to 2 million rows ban jaati hain.

### Optimal

Har row ka trust dekho aur uska square root lo. Row ke features, 1 aur rent ko usse guna karo. Least squares solve karo. Asli rows se leftovers lo, har broker ka jod banao, aur rows ki ginti se divide karo, zero rows ka dhyan rakhte hue.

## Code likho

Input padho, `trusted_fit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d^2) hai aur extra space O(n * d) hai.

Aam galti: Ones ka column scaling ke baad jodna. Tab shuruaati weight ki taakat har row mein alag ho jaati hai, aur line wo nahi rehti jo maangi thi.

**Loss tumhare guna kiye number ka square karta hai, isliye wazan ke root se guna karo.**
