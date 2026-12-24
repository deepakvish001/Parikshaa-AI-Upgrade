## Samasya

**Nested repeats me likhe text ka ek letter dhoondho.**

```text
Input      Output
ab3[cd]e   d
6
```

Code se abcdcdcde print hota hai. Position 6 par letter d hai.

## Samasya samjho

- Digit apne baad wale bracket ko repeat karta hai.
- `k` printed text me 1 se ginta hai, aur wo text tumhe banana nahi hai.
- Text `k` se chhota ho to `-`.

> **Note:** Har level par length 9 guna tak badhti hai, to use 10^18 par rok do.

## Hal tak pahuncho

### Example 1: teesri copy me chhalaang

`4[pqr]` aur k = 8 lo. Har copy me 3 letters hain, to 8 teesri copy me jagah (8 − 1) mod 3 + 1 = 2 par hai, yaani letter q.

**Kyun ye example?** Isse dikhta hai ki saari copies ek jaisi hain, to sirf ek copy ke andar ki jagah matter karti hai.

### Brute force

Poora printed text banao aur index karo. 9 wale das nested groups hi teen billion se zyada letters print karte hain, memory aur time dono se bahut bahar.

### Optimal

Stack ke ek pass se har body ki length, 10^18 par cap, aur har group kahan band hota hai, mil jaata hai. Phir code par left se chalo. Ek letter ek position kha jaata hai. `d` copies aur body length `L` wala group poora chhoot jaata hai jab `k > d·L`, `d·L` ghata kar. Warna saari copies ek jaisi hain, to `k = (k − 1) mod L + 1` karke andar jao. Wapas aane ki zaroorat kabhi nahi.

## Code likho

Input padho, `kthLetter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:printer-roll-code-kth-letter-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `k mod L` lagana, jo copy ke aakhri letter par 0 ban jaata hai.

**Repeats me lengths kaafi hain: jo nahi chahiye use koodkar paar karo.**
