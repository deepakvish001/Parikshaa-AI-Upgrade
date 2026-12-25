## Samasya

**Har town ka sabse paas wala warehouse nikaalo, tie par chhota number.**

```text
Input   Output
6 5 2   1 1 1 5 5 5
5 1
1 2 3
2 3 4
3 4 2
4 5 5
5 6 1
```

Warehouse 1 town 3 tak 3 + 4 = 7 km me pahunchta hai, aur warehouse 5 bhi 5 + 2 = 7 km me. Chhota number 1 jeetta hai.

## Samasya samjho

- Distance total km hai, roads ki ginti nahi.
- Warehouse wala town apna hi number deta hai.
- Jis town se kisi warehouse tak raasta nahi, uska jawab 0 hai.

> **Note:** Warehouse wale towns kisi bhi kram me diye ja sakte hain.

## Hal tak pahuncho

### Example 1: beech ka town

3 towns ek line me, dono roads 4 km, aur warehouses 1 aur 3 par. Town 2 dono se 4 km hai. Pehle koi bhi pahunche, chhota number 1 rehna chahiye. Jawab 1 1 3 hai.

**Kyun ye example?** Ye sabse chhota case hai jahan heap ke kram se tie tay nahi hona chahiye.

### Brute force

(distance, warehouse) pair ko saari roads se behtar karo jab tak kuch badle. Lambi line me hazaaron rounds lagte hain.

### Optimal

Socho ek extra start hai jo har warehouse se 0 km par juda hai. Isliye saare warehouses distance 0 par heap me daalo. Town sudhre to jahan se aaya uska warehouse le. Distance barabar ho to chhota warehouse rakho. Ye distance de sakne wala har town pehle pakka ho chuka hota hai, to number nikalte waqt final hai.

## Code likho

Input padho, `servingWarehouse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-warehouse-for-each-tow-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: har warehouse se alag search chalana, jisme wahi kaam hazaaron baar hota hai.

**Kai starts hon tab bhi search ek hi hoti hai.**
