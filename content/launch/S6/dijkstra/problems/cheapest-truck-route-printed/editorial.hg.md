## Samasya

**Diye gaye tie rules ke saath town 1 se town n ka sabse kam toll wala route print karo.**

```text
Input   Output
5 6     8
1 2 2   1 2 5
2 5 6
1 3 3
3 4 1
4 5 4
1 5 9
```

Do routes 8 ke hain. Town 2 wale me do highways hain, to wahi jeetta hai. Seedha highway 9 ka hai, toll par hi haar jaata hai.

## Samasya samjho

- Pehle toll dekha jaata hai, phir highways ki ginti.
- Aakhri tie route ke ant se peeche ki taraf tay hota hai.
- Route na ho to sirf `-1` print hota hai.

> **Note:** Saare toll positive hain, to `v` se pehle aa sakne wala har town heap se `v` se pehle nikalta hai.

## Hal tak pahuncho

### Example 1: barabar toll ke do routes

4 towns lo: 1-3 ka 1, 3-4 ka 2, 1-2 ka 2 aur 2-4 ka 1. Dono routes 3 ke hain aur do highways wale hain. 4 se pehle 2 ya 3 aata hai, to 2 lo. Route 1, 2, 4 hai.

**Kyun ye example?** Heap town 3 ko pehle nikaalta hai, to pehla parent rakhne wala program 1, 3, 4 print karta.

### Brute force

Har town ke teeno values ko saari highways se behtar karo jab tak kuch badle. Lambi line me karib 20000 rounds lagte hain.

### Optimal

Dijkstra chalao. Jab `v` ka toll sudhre, uski highway ginti aur parent rakho. Toll barabar ho to unhe tabhi badlo jab pair (ginti, parent) chhota ho. Parent ke saare candidates `v` se pehle pakke ho jaate hain, to aakhri choice sahi hai. Phir n se 1 tak parents follow karo.

## Code likho

Input padho, `routeSheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-truck-route-printed-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: parent sirf strictly chhote toll par badalna, isse dono tie rules chhoot jaate hain.

**Shortest path parents se banta hai, aur ties parent update me sambhale jaate hain.**
