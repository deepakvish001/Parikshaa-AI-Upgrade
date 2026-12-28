## Samasya

**Corners ki wo sabse sasti list dhoondho jo beacons ko samjhaye, aur dictionary order mein aisi pehli list.**

```text
Input      Output
2          2500 0 0 0
2 2 3      12 1 0
100 900
200 1600
1600 200
300 1400
1400 300
0 1 0
2 1 2
-1 5
-1 7
3 -1
0
4
0 0
```

Corner 0 mein rukne ki cost 2500 hai. Beech mein corner 1 jaane se beacon par 1100 bachta hai par do moves par 2800 judta hai.

## Samasya samjho

- Ek ajeeb beacon shopper ko hilane ke liye kaafi nahi hai.
- `-1` deewar hai, chhoti cost nahi.

> **Note:** Har minute ka sabse likely corner alag alag chunne se aisi walk ban sakti hai jo impossible ho.

## Hal tak pahuncho

### Example 1: dono siron se dekha gaya ek tie

Teen corners, har start aur beacon ki cost 0, aur sirf moves 0 se 2, 1 se 0 aur 2 se 1 allowed, sab free. Teen minute ke possible paths 0 2 1, 1 0 2 aur 2 1 0 hain, har ek ki cost 0. Dictionary order 0 2 1 chunta hai. Aage chalne wali table jo sabse chhota aakhri corner le, 2 1 0 deti hai.

**Kyun ye example?** Tie tay karne ke do tareeke ulte jawab dete hain.

### Brute force

50 corners aur 20,000 minute par 50 ki power 20,000 paths hain.

### Optimal

Bachi hui walk sirf abhi ke corner par depend karti hai. Maan lo `rest[i]` corner `i` se khatam karne ka sabse sasta tareeka hai. Aakhri minute mein ye beacon cost hai. Ek minute pehle ye beacon cost plus sabse chhota `move[i][j] + rest[j]` hai. Jo sabse chhota `j` ise deta hai use yaad rakho. Phir sabse chhota best pehla corner chuno aur notes ke peeche chalo. Har choice wo sabse chhoti choice hai jo total ko sabse sasta rakhti hai, aur yahi dictionary order hai. NumPy har minute ko ek table sum mein karta hai.

## Code likho

Input padho, `shopper_path` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n S^2) hai aur extra space O(n S) hai.

Aam galti: "Impossible" ke liye aisa bada number jo badhta hi jaaye. 20,000 baar judne par wo overflow karta hai, aur value chhoti ho to sachchi walks use paar kar jaati hain.

**Table us taraf se bharo jahan tie rule khatam hota hai, aur chalo us taraf se jahan wo shuru hota hai.**
