## Samasya

**Batao ki badhti roz ki zaroorat stock se kitne poore din puri ho sakti hai.**

```text
Input    Output
2        3
3 2 20   3
5 0 17
```

Pehle ward ke 1, 2, 3, 4 din ke totals 3, 8, 15, 24 hain. 20 ka stock 3 din cover karta hai.

## Samasya samjho

- Din `i` ko `a + (i - 1)·d` cylinders chahiye.
- Sirf poore din gine jaate hain, bache cylinders ignore hote hain.
- `d` 0 ho sakta hai, tab jawab `b / a` hai, jo 10^18 tak ja sakta hai.

> **Note:** k dinon ka total k ke saath sirf badhta hai, to cover hone wali gintiyaan 0 se jawab tak saare numbers hain.

## Hal tak pahuncho

### Example 1: chhota stock

a = 2, d = 3, b = 16 lo. Zarooratein 2, 5, 8, 11 hain. Totals 2, 7, 15, 26, to 3 poore din aate hain aur 1 cylinder bach jaata hai.

**Kyun ye example?** Stock ek din ke beech me khatam hota hai, jisse dikhta hai ki din ka hissa nahi gina jaata.

### Brute force

Ek ek din ghatao. Chhoti zaroorat aur bade stock par loop 10^18 din tak chalta hai.

### Optimal

Jawab par 0 aur `b / a` ke beech binary search karo. `d > 0` ho to `k(k-1)/2 ≤ b` bhi hota hai, to `k` 2·10^9 se aage nahi jaata aur `k(k-1)/2` 64 bit me aata hai. Test `k(k-1)/2 ≤ (b - k·a) / d` wahi baat kehta hai jo cost test, bina bade product ke.

## Code likho

Input padho, `fullDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:oxygen-stock-full-days-run]]

Time complexity O(q log b) hai aur extra space O(1) hai.

Aam galti: floating point square root par bharosa, ya `d · k · (k-1)` seedha guna karna.

**Bade numbers guna karne se pehle unki seema tay karo, ya unhe doosri taraf division bana do.**
