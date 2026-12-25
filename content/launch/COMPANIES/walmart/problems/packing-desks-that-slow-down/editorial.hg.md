## Samasya

**Zyada se zyada p dheeme hote desks se m parcels pack karne ka sabse kam time nikaalo.**

```text
Input   Output
3 2 5   9
2 1
3 0
1 5
```

8 minute me har desk 2 parcels karta hai, to do desks 4 dete hain. 9 minute me pehla desk 3 karta hai (2+3+4) aur doosra 3 (3+3+3), to 5 ho jaate hain.

## Samasya samjho

- `t` pehle parcel ka time hai aur `d` batata hai har agla kitna badhta hai.
- Sirf `p` desks chalte hain, aur chunav tumhara hai.
- Desks saath kaam karte hain, to time un me sabse lamba wala hai.

> **Note:** Kaunse desks best hain ye is par hai ki time kitna hai: tez par thakne wala desk sirf chhote time me jeetta hai.

## Hal tak pahuncho

### Example 1: tez shuru karne wala best nahi

Ek plug, 4 parcels, desk A me 1 aur 10, desk B me 5 aur 0 lo. 10 minute me A sirf 1 parcel karta hai, B 2 karta hai. 20 minute me B 4 kar leta hai, to jawab 20 hai.

**Kyun ye example?** Sabse jaldi pehla parcel karne wala desk chunne par A aata hai aur time bahut bada ho jaata hai.

### Brute force

Har minute try karo, ya desks ka har set. Jawab karib 500000000000 ho sakta hai aur sets bahut zyada hain.

### Optimal

Agar `T` minute kaafi hain to usse zyada bhi kaafi hain, isliye `T` par search karo. Tay `T` ke liye har desk ki apni ginti hai: sabse bada `x` jisme `x·t + d·x·(x−1)/2 ≤ T`, jo doosri binary search se milta hai. Desks ko kuch jodta nahi, to best chunav bas sabse badi `p` ginti hai. Unka sum `m` tak pahunche to neeche jao, warna upar. Upar wali hadd ek desk ke akele time se shuru karo, aur 64-bit numbers lo.

## Code likho

Input padho, `fastestPacking` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:packing-desks-that-slow-down-run]]

Time complexity O(n · log m · log A + n log n · log A), A is the answer hai aur extra space O(n) hai.

Aam galti: search se pehle hi desks ko unke pehle time se chun lena.

**Pehle time fix karo; phir workers ka chunav ek simple sort ban jaata hai.**
