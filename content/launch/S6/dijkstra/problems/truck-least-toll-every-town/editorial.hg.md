## Samasya

**Town 1 se har town tak sabse kam total toll nikaalo.**

```text
Input   Output
5 4     0 5 2 9 -1
1 2 7
1 3 2
3 2 3
2 4 4
```

Town 3 ka 2 hai. Wahan se town 2 ka 2 + 3 = 5, jo 7 se behtar hai. Phir town 4 ka 9, aur town 5 kata hua hai.

## Samasya samjho

- Har highway dono taraf chalta hai.
- Route ka toll uske highways ke toll ka jod hai.
- Jis town ka koi route nahi, uske liye `-1` print hota hai.

> **Note:** Do towns ke beech do highways ho sakte hain. Sasta wala apne aap jeet jaata hai.

## Hal tak pahuncho

### Example 1: sasta ghoom kar jaane wala raasta

3 towns lo: 1-2 ka 10, 1-3 ka 4 aur 3-2 ka 1. Pehle town 2 par 10 aur town 3 par 4 likha jaata hai. Town 3 agla nikalta hai aur town 2 ko 5 kar deta hai. Baad me purana pair (10, town 2) heap se nikalta hai aur phenk diya jaata hai.

**Kyun ye example?** Isme sudhaar bhi dikhta hai aur purana pair bhi, yahi do cheezein code ko sambhalni hain.

### Brute force

Saari highways ko baar baar dekho jab tak koi toll sudhre. 20000 towns ki lambi line me 20000 rounds lag sakte hain, karib 40 crore checks.

### Optimal

Sabse kam pata toll wala town kabhi aur sasta nahi ho sakta, kyunki saare toll positive hain. Min-heap wo town jaldi deta hai. Har padosi ke liye naya toll purane se milao aur sudhre tabhi push karo. Jis pair ka toll stored value se bada hai wo stale hai, use chhod do.

## Code likho

Input padho, `leastTolls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:truck-least-toll-every-town-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: town ko pehli baar dekhte hi uska toll pakka kar dena. Baad ka route sasta ho sakta hai.

**Sabse sasta town pehle pakka karo, aur purani heap entry par bharosa mat karo.**
