## Samasya

**Sockets ke andar theek K belts tunnels me lagao, sabse zyada tonne ke liye.**

```text
Input           Output
7 3             24
1 2 2 1 1 1 1
1 2 2 3 3 1
9 8 5 7 6 4
```

Tunnels 2, 3 aur 5 sabse bhaari teen hain, aur sockets unhe saath me allow karte hain: 24.

## Samasya samjho

- Jis chamber me socket nahi use koi belt nahi chhoo sakta.
- Saare K belts lagne chahiye, chahe kam belts zyada le jaate hon.

> **Note:** F(k) theek k belts ka best hai. Ye even aur odd depths ke beech ka flow problem hai, isliye F(k + 1) - F(k) kabhi nahi badhta.

## Hal tak pahuncho

### Example 1: ek belt jo nuksaan karta hai

1, 100, 1 wali tunnels ki line lo, har chamber me ek socket. F(1) = 100 aur F(2) = 2. Doosre belt ka fayda -98 hai, jabki har w positive hai.

**Kyun ye example?** Sahi daam negative ho sakta hai.

### Brute force

Belts ki ginti par table ko karib n² steps chahiye, yahan 3.6 · 10^9.

### Optimal

Har belt par x daam lagao aur kitne bhi chuno. Har chamber me ek child ka fayda `w - x` hai, aur usme se wo ghatao jo child apna ek socket dene par khota hai. Sabse bade positive fayde lo, zyada se zyada b, ya b - 1 agar upar wali tunnel lagi hai. Barabar total me zyada belts wala chuno. Sabse bade x par binary search karo jo kam se kam K belts de; jawab total plus x · K hai. Agar sabse chhote daam par bhi K se kam hain, to -1 print karo.

## Code likho

Input padho, `mostCoal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-k-coal-belts-run]]

Time complexity O(n log n log(n · w)) hai aur extra space O(n) hai.

Aam galti: x ko sirf -10^4 tak dhoondhna. Ek fayda saare w ke sum ke minus tak gir sakta hai.

**Jab fayde sirf ghat-te hain, to daam ginti ki jagah le leta hai.**
