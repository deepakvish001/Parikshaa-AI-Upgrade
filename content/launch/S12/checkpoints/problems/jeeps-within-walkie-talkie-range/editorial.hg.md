## Samasya

**Wo saara time jodo jab dono jeeps zyada se zyada D door hain.**

```text
Input    Output
5        5.000000
0 0 4
3 1 0
3 1 0
2 1 0
2 1 0
10 0 4
3 -1 0
3 -1 0
2 -1 0
2 -1 0
```

Antar 10 se shuru hota hai aur har second 2 ghatta hai. 2.5 se 7.5 tak ye 5 ya kam hai, yaani 5 second.

## Samasya samjho

- Har jeep ke legs ke apne time hain.
- Ruk chuki jeep wahin khadi hai aur baat kar sakti hai.
- Range ek jeep ke chaaron taraf circle hai.

> **Note:** Range ko ek pal chhoona kuch nahi jodta.

## Hal tak pahuncho

### Example 1: ek khadi jeep, ek guzarti hui

D = 5 lo, ek jeep (0, 0) par khadi, doosri (−10, 3) par velocity (2, 0) se. Doori 5 ya kam tab hai jab x ka antar 4 ke andar ho, yaani x = −4 se x = 4: time 3 se time 7, 4 second. Leg sirf 5 second ka hota to piece 2 deta.

**Kyun ye example?** Isse dikhta hai ki quadratic ke roots ko piece ki lambai me kaatna zaroori hai.

### Brute force

Time me second dar second chalo aur har second ke andar khojo. Chhote routes par theek hai par exact banana mushkil hai, aur har leg ko har leg se jodna O(p·q) hai, bahut slow.

### Optimal

Dono leg lists merge karo: koi bhi jeep badle to piece khatam. Piece me relative position `p + v·s` hai, p aur v poore numbers. `|p + v·s|^2 ≤ D^2` solve karo: a = |v|^2 ho to `a·D^2 − cross(p, v)^2` batata hai ki roots hain ya nahi, aur ye 64 bits me exact hai. Dono roots ko piece me kaato. v zero ho to poora piece ginta hai ya bilkul nahi.

## Code likho

Input padho, `talkTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeeps-within-walkie-talkie-ran-run]]

Time complexity O(p + q) hai aur extra space O(p + q) hai.

Aam galti: dono velocities barabar hone par zero se divide karna ya piece chhod dena, aur chhote route ke end par ruk jaana.

**Do chalte points ko ghatao to ek chalta point bachta hai.**
