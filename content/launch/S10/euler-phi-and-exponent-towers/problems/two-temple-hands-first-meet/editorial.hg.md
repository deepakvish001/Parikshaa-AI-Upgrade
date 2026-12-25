## Samasya

**Sabse chhota t ≥ 1 batao jahan a^t ≡ b^t (mod m), warna -1.**

```text
Input   Output
2       3
7 3 5   2
8 2 6
```

Modulo 7 me 3 ki powers 3, 2, 6 aur 5 ki 5, 4, 6 hain, to tick 3. Modulo 8 me 2 ki powers 2, 4 aur 6 ki 6, 4 hain, to tick 2.

## Samasya samjho

- Dono suiyan `1 mod m` se shuru hoti hain, par tick 0 nahi gina jaata.
- `a` aur `b` me `m` ke primes ho sakte hain.
- `m` `10^12` ho to itne ticks chalna mumkin nahi.

> **Note:** m ke factorization me har exponent 40 se chhota hai.

## Hal tak pahuncho

### Example 1: m = 7, a = 2, b = 4

Ratio 2 · 4^-1 = 4 hai, aur modulo 7 me 4 ka order 3 hai. To pehli mulaqat tick 3 par: modulo 7 me 2^3 = 1 aur 4^3 = 1.

**Kyun ye example?** Yahan m prime hai, to sirf order matter karta hai.

### Brute force

Tick-tick koodo jab tak marks mil na jayein ya m + 50 ticks ho jayein.

### Optimal

Ticks 1 se 45 seedhe check karo. Baad ke ticks ke liye m ka har prime power dekho. Prime a aur b dono ko divide kare to dono powers uske modulo 0 hain, kyunki t uske exponent se aage hai. Sirf ek ko kare to kabhi nahi milte. Bache M par dono invertible hain, aur a^t ≡ b^t matlab (a·b^-1)^t ≡ 1, to t order ka multiple hai. 45 se bada sabse chhota aisa multiple jawab hai.

## Code likho

Input padho, `firstMeet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-temple-hands-first-meet-run]]

Time complexity O(sqrt(m) + 45) for each pair hai aur extra space O(log m) hai.

Aam galti: common prime dikhte hi -1 print karna, ya bhool jaana ki suiyan us prime ke khatam hone se pehle mil sakti hain.

**Chhote ticks haath se, bade ticks order se.**
