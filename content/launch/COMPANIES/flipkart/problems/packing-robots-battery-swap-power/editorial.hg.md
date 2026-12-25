## Samasya

**Wo sabse chhota time batao jisme zyada se zyada s robots, blocks ke beech rukte hue, m parcels pack kar dein.**

```text
Input    Output
3 2 10   15
2 3 5
3 10 1
4 2 1
```

15 minute par do best counts 5 aur 5 hain, yaani 10. 14 par wo 4 aur 4 hain.

## Samasya samjho

- Har chuna robot apna kaam karta hai, to counts jud jaate hain.
- Battery change tabhi mayne rakhti hai jab uske baad bhi kaam ho.
- Robots ka set poore run ke liye tay hai.

> **Note:** Kaunse robots best hain ye time par depend karta hai, isliye unhe check ke andar chuno.

## Hal tak pahuncho

### Example 1: tez robot jiski battery change lambi hai

Robot P ek parcel 1 minute me karta hai aur har 2 ke baad 10 minute rukta hai. Robot Q 3 minute leta hai aur kabhi nahi rukta. 6 minute me P 2 aur Q 2 karta hai. 24 minute me P 4 aur Q 8 karta hai.

**Kyun ye example?** Isse dikhta hai ki har time ke liye sabse tez robot hi best nahi hota.

### Brute force

Ghadi minute-minute badhao aur dobara gino. Jawab karib 2·10^15 minute ho sakta hai, to ye kabhi khatam nahi hota.

### Optimal

Zyada time me kabhi kam parcels nahi bante, isliye time par binary search karo. T ke liye k parcels aur ek change ka block k·a + r minute leta hai; poore blocks jodo aur aakhri hisse ke zyada se zyada k parcels. Kisi robot ko m se zyada ginne ki zaroorat nahi, to har count ko m par rok do; warna bahut bade counts ka sum 64 bit se bahar chala jaata hai. s sabse bade counts lo. Akela pehla robot ek safe upper bound deta hai.

## Code likho

Input padho, `fastestFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:packing-robots-battery-swap-po-run]]

Time complexity O(n log n · log T) hai aur extra space O(n) hai.

Aam galti: search se pehle s robots speed dekhkar chun lena.

**Jab jawab time ho aur zyada time se sirf faayda ho, to time search karo aur helpers check ke andar chuno.**
