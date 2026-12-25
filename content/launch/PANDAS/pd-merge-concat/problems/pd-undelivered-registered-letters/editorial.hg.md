## Samasya

**Kin booked chitthiyon ki receipt nahi aayi, aur kin receipts ki booking nahi thi?**

```text
Input         Output
1             2
3 4           kota 1 asha
agra 1 ravi   agra 2 john
kota 1 asha   1
agra 2 john   puri 7
agra 1
puri 7
puri 7
agra 1
```

`agra 1` match ho gayi. `kota 1` aur `agra 2` abhi pending hain, booking wale order mein. `puri 7` ke do scan milkar ek stray hain.

## Samasya samjho

- Key (`office`, `number`) ka pair hai, akela koi ek kabhi nahi.
- Receipts repeat ho sakti hain.
- Dono answers ek hi sawaal hain, dono taraf se poochha hua.

> **Note:** ek ek column par `isin` pair ko check nahi karta.

## Hal tak pahuncho

### Example 1: cross hue pairs

`agra 1` aur `kota 2` book karo, aur receipts `agra 2` aur `kota 1` aayin. Office `agra` receipts mein hai aur number 1 bhi, phir bhi `agra 1` kabhi receive nahi hui. Dono columns par merge ko koi match nahi milta, to dono chitthiyan pending hain aur dono receipts strays.

**Kyun ye example?** columns alag alag check karte to dono chitthiyan delivered lagti.

### Brute force

Har booked chitthi ke liye poori receipt list dhoondo, aur har receipt ke liye bookings. Sahi hai par Python mein `b * r` steps lagte hain.

### Optimal

Dobara wali receipts hatao. `booked` ko unke saath dono columns par `how="left"` aur `indicator=True` se merge karo; `left_only` wali rows pending hain, aur left merge left table ka order rakhta hai. Phir alag receipts ko booked keys ke saath waise hi merge karo, `left_only` rakho aur dono columns se sort karo.

## Code likho

Input padho, `unmatched_letters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((b + r) log(b + r)) hai aur extra space O(b + r) hai.

Aam galti: do alag `isin` test lagana, ya bhoolna ki dobara scan se stray bhi dobara aata hai.

**Anti join ek left join hai jisme sirf wo rakhte ho jise kuch nahi mila.**
