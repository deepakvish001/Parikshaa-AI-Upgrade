## Samasya

**Har miner ke liye wo pehla day batao jab `a` se `b` tak odd tunnels wala raasta hota hai.**

```text
Input   Output
6 5 3   4
1 2     5
2 3     -1
4 5
3 4
3 1
1 4
4 4
2 6
```

Miner 2 cave 4 se nikalta hai aur wahin lautta hai. Day 4 tak har chakkar ki length even hai. Day 5 ki tunnel 3-1 triangle 1, 2, 3 band karti hai, aur wo uska ek chakkar laga sakta hai.

## Samasya samjho

- Lamp ant me tabhi bujha hota hai jab tunnels ki ginti odd ho.
- Ek tunnel baar baar use ho sakti hai, isliye group me kahin bhi odd chakkar ho to use kisi bhi raaste me joda ja sakta hai.
- `a = b` ho to miner ko odd chakkar chahiye.

> **Note:** Jo ek day par possible hai wo baad ke har day par bhi possible hai.

## Hal tak pahuncho

### Example 1: triangle jo baad me banta hai

Tunnels 1-2, 2-3, 3-4, 4-2 lo. Miner 1 se 3 jaata hai. Day 2 par sirf even length possible hai. Day 4 par chakkar 2, 3, 4 ki length 3 hai. To wo 1, 2, 4, 3 chalta hai, teen tunnels, aur jawab 4 hai.

**Kyun ye example?** Caves bahut pehle jud chuke the. Jawab us chakkar se aaya jo baad me band hua.

### Brute force

Har miner ke liye tunnels phir se jodo. Ye 20000 · 40000 steps tak hai, bahut slow.

### Optimal

Har cave ko uske group me ek side do, jo DSU me parent tak ki parity ke roop me rehti hai. Group ke andar ki tunnel jiske dono sire ek hi side par hon, group ko odd bana deti hai. Odd group milne ke baad bhi odd rehta hai. Miner ka kaam ho jaata hai agar uske caves ek group me hain aur alag sides par hain, ya group odd hai. Ab saare miners ka search ek saath karo. Ek round me har miner ko uski days ki range ke beech me rakho, days par ek baar chalo, aur uske day par range aadhi karo. Karib 16 rounds ke baad har range ek hi day hai.

## Code likho

Input padho, `lampDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flipping-lamp-walks-run]]

Time complexity O((n + m + q) · log m · log n) hai aur extra space O(n + m + q) hai.

Aam galti: chhota group bade ke neeche lagte waqt odd ka nishaan kho dena.

**Agar ek day ki check ke liye poora sweep chahiye, to har round me sabke liye ek hi sweep karo.**
