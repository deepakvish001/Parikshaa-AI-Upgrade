## Samasya

**Sirf clockwise ghumne wale thele ka sabse tez raasta nikalo.**

```text
Input                     Output
4 4                       90150
1 2 100 0 180000
2 4 50 90000 270000
1 4 100000 45000 225000
2 3 7 30000 200000
```

Thela 100 seconds baad junction 2 par muh 0 ki taraf pahunchta hai. 90000 tak ghoomta hai aur 50 seconds chalta hai, kul 90150, seedhi road se kam.

## Samasya samjho

- Junction par time is par depend karta hai ki thele ka muh kis taraf hai.
- Road se nikalte waqt direction `b + 180000` hoti hai, circle ke hisab se.
- Shuru me koi bhi direction free hai.

> **Note:** `x` se chhoti direction par ghumne ke liye 359999 paar karke 0 se phir shuru karna padta hai.

## Hal tak pahuncho

### Example 1: ek unit left

1 se 2 tak seedhi road lo, to thela 2 par muh 0 ki taraf aata hai. Agli road 2 se direction 359999 me nikalti hai, ek unit left. Thela left nahi ghoom sakta, to 359999 units right ghoomta hai. Direction 1 wali road ko sirf 1 second lagta.

**Kyun ye example?** Isse dikhta hai ki ghumne ki disha matter karti hai, aur cost circle par ghoom kar aati hai.

### Brute force

Har arrival ka ek state rakho aur junction ki har road try karo. 20000 roads aur 20000 arrivals wale junction par 400 million turns hote hain.

### Optimal

Clockwise ghumna beech ki har direction se guzarta hai, aur times jud jaate hain. To har junction par saari arrival aur exit directions ko circle par sort karo. Har point ko agle se gap ki cost se jodo, aur aakhri ko pehle se. Exit point apni road se door wale sire ke arrival point se `len` cost me juda hai. Same direction par arrivals ko exits se pehle rakho, taaki seedha jaana 0 ka ho. Isse zyada se zyada 80000 nodes bante hain, har ek ke do links, aur Dijkstra jaldi khatam hota hai.

## Code likho

Input padho, `quickestCart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:handcart-wheel-turns-only-to-r-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: junction par ek hi best time rakhna, ya aakhri direction se pehli wali ka link bhool jaana.

**Jab choices ke beech ki cost kisi order me judti hai, to saare pairs ki jagah padosiyon ki chain banao.**
