## Samasya

**Har padosi group ke liye desk ka finishing minute jodo.**

```text
Input   Output
4       115
1 4
2 3
10 1
11 5
```

Traveller 3 minute 10 par aata hai, jab pehle do 8 par nipat chuke. To traveller 3 aur 4 wala har group 16 par khatam hota hai.

## Samasya samjho

- Har group akele serve hota hai, jaise baaki aaye hi nahi.
- Officer ko kisi traveller ka wait karna pad sakta hai.
- Jawab modulo 1000000007 me chahiye.

> **Note:** Group ka finish is par tika hai ki officer ka aakhri busy hissa kahan se shuru hota hai.

## Hal tak pahuncho

### Example 1: beech me ek wait

Travellers (0,1), (10,5), (11,1) lo. Teeno ka group 16 par khatam hota hai: officer minute 10 tak rukta hai, phir 5 aur 1 minute kaam karta hai. To busy hissa doosre traveller se shuru hota hai.

**Kyun ye example?** Group ke dono ends is finish ko explain nahi karte.

### Brute force

Har possible pehle traveller se desk simulate karo. Sabse badi list par ye karib 800 million steps hain, bahut slow.

### Optimal

Agar busy hissa `i` se shuru ho, to finish `a_i` plus `i` se `r` tak ka kaam hai. Koi aur `i` isse pehle ya barabar value deta hai, to finish group ke saare `i` par maximum hai. Prefix sums se ye `max(a_i - P[i-1]) + P[r]` banta hai. Fixed `r` ke liye har `l` ke `max` ka sum chahiye. Values ka stack rakho, har ek ke saath wo kitne starts jeetti hai. Nayi value sab chhoti values ko pop karke unke starts le leti hai.

## Code likho

Input padho, `finishSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:passport-desk-finish-every-gro-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: stack se value pop karna par running sum se uska hissa na hatana.

**Queue ka finishing time ek maximum hai, aur saari stretches ke maximum stack ka kaam hain.**
