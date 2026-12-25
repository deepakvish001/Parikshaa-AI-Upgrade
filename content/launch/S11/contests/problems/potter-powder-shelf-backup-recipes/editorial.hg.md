## Samasya

**Wo non-empty powder sets gino jinme har powder set ke andar fit hone wale kam se kam do cards use karte hon.**

```text
Input       Output
5 3         2
3 5 6 1 1
```

Number 1 wale do cards shelf {0} ko safe banate hain. Poori shelf ko har card dikhta hai, aur har powder ke kam se kam do users hain. Baaki shelves me kisi powder ka ek hi user hai.

## Samasya samjho

- Card shelf me fit hota hai jab uske bits shelf ke bits ka subset hon.
- Barabar number wale cards bhi do cards gine jaate hain.
- Khaali shelf nahi gini jaati.

> **Note:** Sawaal har set ke andar ke cards ka hai, yaani saare subsets par sawaal.

## Hal tak pahuncho

### Example 1: ghere me teen cards

Teen powders aur cards 3, 6, 5 lo. Poori shelf 7 ko teeno dikhte hain; powder 0, 3 aur 5 me hai, powder 1, 3 aur 6 me, powder 2, 6 aur 5 me. To shelf 7 safe hai. Shelf 3 ko sirf card 3 dikhta hai, to wo safe nahi.

**Kyun ye example?** Koi chhoti shelf safe nahi, aur har powder ke do users alag cards hain.

### Brute force

2^m shelves me se har ek ke liye saare cards dekho aur har powder ke users gino. Paanch lakh shelves aur 100000 cards ke saath ye namumkin hai.

### Optimal

Har set ke liye do masks rakho: ek baar ya zyada aaye powders, aur do baar ya zyada. Shuruaat cards se karo. Phir sum over subsets ki tarah bit-by-bit chalo, aur bit-rahit set ko bit-wale set me merge karo. Naya "twice" dono taraf ka "twice" hai, plus wo powders jo dono ke "once" me hain. Sum over subsets har card ko set me theek ek baar laata hai, isliye koi card double nahi ginta. Set safe hai jab "twice" set ke barabar ho.

## Code likho

Input padho, `countShelves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:potter-powder-shelf-backup-rec-run]]

Time complexity O(n + m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: sirf cards ka OR rakhna, jo do ke bajaye ek user check karta hai.

**Subset DP sirf sum nahi le jaata; disjoint groups ko jodne wala koi bhi merge chalta hai.**
