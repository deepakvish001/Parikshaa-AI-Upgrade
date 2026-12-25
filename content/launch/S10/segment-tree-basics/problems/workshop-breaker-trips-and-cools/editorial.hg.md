## Samasya

**Di hui heat se machines ki range chalu karne par trips aur aakhri heat gino.**

```text
Input     Output
4 3 5     2 0
3 4 2 3   2 0
2 1 4 0
1 2 1
2 1 4 1
```

Heat 0 se loads 3 aur 4 milkar 7 hote hain, trip. Phir 2 aur 3 se 5, ek aur trip.

## Samasya samjho

- Type 1 event ek load badalta hai.
- Trip `c` ya usse zyada par hoti hai, aur heat 0 ho jaati hai.
- Har sawaal apni shuruaati heat `h` deta hai.

> **Note:** Extra heat kho jaati hai, isliye loads ka sum kuch nahi batata. Order matter karta hai.

## Hal tak pahuncho

### Example 1: do blocks

`c = 4` lo, block A ke loads 2, 3 aur B ke 1, 3. A heat 0 se 2, phir trip se 0: ek trip, end 0. A heat 2 se turant trip, phir 3 judta hai: heat 3, ek trip. B heat 0 se 1, phir trip: end 0. B heat 3 se pehle par trip, phir 3: heat 3, ek trip. A(0) ke baad B(0) milkar 2 trips.

**Kyun ye example?** Isse dikhta hai ki block ki shuruaati heat uske andar ka haal badal deti hai.

### Brute force

Har sawaal par machines ek-ek chalu karo, kul 40 crore steps tak.

### Optimal

Heat ke zyada se zyada 10 values hain. To block ke liye har shuruaati heat par likho ki kahan khatam hota hai aur kitni trips hoti hain. Leaf aasaan hai. Do blocks jodne ke liye start `s` par left ki aakhri heat `m` lo, phir right table me `m` padho aur trips jodo. Aisi tables kisi bhi grouping me judti hain, to segment tree me rehti hain. Sawaal ko tables jodne ki zarurat bhi nahi: uske paas ek heat hai, jo dhakne wale nodes se left se right guzarti hai.

## Code likho

Input padho, `breakerRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:workshop-breaker-trips-and-coo-run]]

Time complexity O((n + q · log n) · c) hai aur extra space O(n · c) hai.

Aam galti: extra heat aage le jaana. Breaker theek 0 se shuru karta hai.

**Jab state bahut chhoti ho, to block ka jawab har state ke liye rakh lo.**
