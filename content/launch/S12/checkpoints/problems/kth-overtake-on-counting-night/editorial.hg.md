## Samasya

**Wo exact time batao jab k-vi baar do vote totals barabar hote hain.**

```text
Input   Output
3 2     10 3
10 1
6 3
0 4
```

Teen pairs 2, 10/3 aur 6 par milte hain. Kram me doosra 10/3 hai.

## Samasya samjho

- Har total ek seedhi line hai, aur overtake wahan hai jahan time 0 ke baad do lines katti hain.
- Ek point se guzarti lines me har pair ka alag overtake hai.
- Ek jaisi lines kabhi overtake nahi karti, aur barabar speed wali lines kabhi nahi milti.

> **Note:** 200 million pairs ho sakte hain, isliye times list nahi kar sakte.

## Hal tak pahuncho

### Example 1: do paas-paas ke times

Lines (6, 0), (0, 2), (5, 0) aur (0, 1) lo. Crossings 2.5, 5, 3 aur 6 par hain. Sort karke 2.5, 3, 5, 6. T = 4 par kram me do pairs ulte hain, to 3ra crossing 4 ke baad hai.

**Kyun ye example?** Isse dikhta hai ki ek number T crossings ko do hisson me baant deta hai, aur ek taraf ginne ke liye sirf T wala kram chahiye.

### Brute force

Saare pairs ke times fraction me nikaal kar sort karo. Ye O(n^2 log n) time aur O(n^2) memory hai, 20000 lines ke liye bahut zyada.

### Optimal

(a, b) se sort karo. Time T par koi pair kat chuka hai tabhi jab uska kram ulta ya barabar ho, to merge sort se aise pairs gino aur ek jaisi lines wale pairs ghata do. Ginti T ke saath badhti hai, isliye T = m / 2^28 par binary search karo. Time ka denominator zyada se zyada 10^4 hai, to do alag times me kam se kam 10^-8 ka farak hai, jo ek grid cell se bada hai. Aakhri cell me ek hi overtake time hai: pehla q jisme m·q mod 2^28 < q ho, wahi use deta hai.

## Code likho

Input padho, `kthOvertake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-overtake-on-counting-night-run]]

Time complexity O(n log n · log(max a · 2^28)) hai aur extra space O(n) hai.

Aam galti: Jawab ke liye floating point use karna, ya sirf strict inversions ginna, jisse theek T par hone wala crossing chhoot jaata hai.

**K-va crossing chunne ke liye inversions gino aur time par binary search karo.**
