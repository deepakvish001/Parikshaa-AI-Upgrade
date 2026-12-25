## Samasya

**Paas wale payments ke wo pairs gino jinka jod `d` se divide hota hai.**

```text
Input         Output
6 2 5         5
2 3 8 7 6 4
```

`w = 2` par har payment usse pehle ke do dekhta hai. Jod 5, 10, 10, 15 aur 10 wale pairs se 5 milta hai.

## Samasya samjho

- Pair ki positions me antar zyada se zyada `w` hona chahiye.
- Jod fit hai ya nahi, ye sirf `d` se divide karne ke remainders tay karte hain.
- Jawab lagbhag 5 billion tak ja sakta hai, jo 32-bit number me nahi aata.

> **Note:** Distance wala niyam hi aapko poori list ke remainders seedha ginne se rokta hai.

## Hal tak pahuncho

### Example 1: ek partner jo window se bahar chala jaata hai

Amounts 4, 1, 1, 6 lo, `w = 2` aur `d = 10`. Dono 1 ko partner nahi milta. Jab 6 aata hai, payment 4 teen jagah peeche hai, to wo hat chuka hai. Dono 1, 6 ke kaam nahi aate, aur jawab 0 hai.

**Kyun ye example?** `w = 3` hota to isi list ka jawab 1 hota, to hatane wala step sach me matter karta hai.

### Brute force

Har payment ke liye pichhle `w` payments check karo. `n` aur `w` dono 100000 hon to ye lagbhag 5 billion checks hain, bahut slow.

### Optimal

Do amounts tab fit hain jab unke remainders ka jod 0 ya `d` ho. To remainder `r` wale payment ko `(d - r) % d` chahiye. Size `d` ka array `seen` rakho jisme sirf pichhle `w` payments ke remainders hon. Position `j` par pehle `j - w - 1` wala payment hatao, phir `seen[need]` total me jodo, phir `r` daalo. Har step me kuch hi operations hain.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearby-payments-full-lots-run]]

Time complexity O(n + d) hai aur extra space O(d) hai.

Aam galti: doosra `% d` bhool jaana. Tab remainder 0 ko `d` chahiye, jo array ka index hi nahi.

**Ginti wali window "paas me kitne partner" ka jawab ek step me deti hai.**
