## Samasya

**Heights ki grid se har khambe ka east aur north slope nikalo aur sabse lambe gradient wala khamba batao.**

```text
Input      Output
1          2.000000 2.500000 3.000000
2 3 2 5    7.000000 5.000000 3.000000
10 14 20   0.000000 2.000000 2.000000
10 24 30   0.000000 2.000000 2.000000
           1 0
```

Row 1, column 0 kinare ka khamba hai: wo ek doori leta hai, (24 − 10) / 2 = 7, aur koi doosra khamba iske paas nahi aata.

## Samasya samjho

- Column index east chalta hai, row index north.
- Beech ke khambe do dooriyon tak dekhte hain, kinare wale sirf ek.
- Tedhe samtal khet mein kai khambe barabar hote hain; tab padhne ke kram mein pehla jawab hai.

> **Note:** Rounding se do barabar steepness aakhri digit mein alag ho sakti hain. Isiliye statement ek farq deta hai, aur pehla khamba chunne se pehle sabse badi value nikali jaati hai.

## Hal tak pahuncho

### Example 1: zameen ki ek patti

Heights 3, 7, 5 ki ek row, dx = 2. Baayan kinara (7 − 3) / 2 = 2 deta hai, beech (5 − 3) / 4 = 0.5, daayan kinara (5 − 7) / 2 = −1. Row ek hi hai, isliye saare north slopes 0 hain. Sabse steep khamba column 0 hai.

**Kyun ye example?** Isme dono tarah ke khambe hain aur ek aisi disha bhi jisme ek hi khamba hai.

### Brute force

Har khambe par jao, kinaron ki jaanch ke saath dono dishaon ke padosi dekho, aur divide karo. Ye seedha aur sahi hai, par Python 20,000 khambe ek ek karke karta hai.

### Optimal

Khiski hui poori tables ko ghatao. Axis 1 par dx lo, axis 0 par dy; pehle aur aakhri column ya row ko ek taraf ka farq milta hai. Length 1 ki axis ko zeros milte hain. Phir har khambe par gradient ki length lo, sabse badi dhoondho, aur us farq ke andar wala pehla khamba return karo.

## Code likho

Input padho, `field_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * c) hai aur extra space O(r * c) hai.

Aam galti: Pehle index ko x samajh lena. Barabar doori wali square grid par kuch galat nahi dikhta, phir bhi dono tables aapas mein badli hoti hain.

**Ghatane se pehle bolo ki kaunsa index kis taraf chalta hai.**
