## Samasya

**Alag senders ke wo pairs gino jinka total weight k ka multiple ho.**

```text
Input         Output
5 10          4
3 7 17 13 7
1 1 2 2 3
```

k = 10 me remainder 3, remainder 7 ke saath jodi banata hai. Ek hi sender wale pairs kat jaate hain, aur do senders wale pairs gine jaate hain.

## Samasya samjho

- Pair do positions se banta hai, to barabar weights bhi alag pairs dete hain.
- Ek parcel kai pairs me aa sakta hai.
- Jawab 20 billion ke paas ja sakta hai, isliye 64 bit chahiye.

> **Note:** Remainder pata chalne ke baad asli weight ki zaroorat nahi rehti.

## Hal tak pahuncho

### Example 1: chaar parcels aur chhota k

k = 5 lo, weights 1, 4, 6, 9 aur senders 1, 2, 2, 1. Remainders 1, 4, 1, 4 hain. 4 g wala parcel pehle ke 1 g se fit hai aur sender alag hai. 6 g, 4 g se fit hai, par dono sender 2 ke hain. 9 g, 1 g se (same sender, mana) aur 6 g se (manzoor) fit hai. Do pairs.

**Kyun ye example?** Isse dikhta hai ki sirf sahi total kaafi nahi, har remainder ke liye sender bhi dekhna padta hai.

### Brute force

Har pair par dono conditions check karo. Ye sahi hai, par 200000 parcels par karib 20 billion checks lagte hain.

### Optimal

Total `k` ka multiple tabhi hai jab dono remainders ka jod 0 ya `k` ho. To remainder `r` wale parcel ko `(k - r) % k` chahiye. Ek map me remainder se pehle ke parcels ki ginti rakho, doosre me sender aur remainder saath. Pehla count jodo aur doosra ghatao. Phir current parcel dono maps me daalo.

## Code likho

Input padho, `cratePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crate-pairs-from-different-sen-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `k - r` dhoondhna bina `k` se modulo liye, jisse exact multiples wale saare pairs chhoot jaate hain.

**Jo fit hota hai sab gino, phir jo niyam mana karta hai wo ghata do.**
