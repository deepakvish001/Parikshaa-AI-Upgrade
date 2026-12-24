## Samasya

**Junction n tak sabse jaldi pahunchne ka minute batao, jab road tabhi paar ho jab gate khula rahe.**

```text
Input       Output
4 5         8
1 2 4 5 5
1 3 2 2 3
3 2 3 4 1
2 4 3 3 4
3 4 6 8 2
```

Ambulance junction 3 par minute 2 par pahunchti hai aur turant 4 wali road me ghusti hai. Crossing minute 8 par khatam hoti hai, gate band hote hi, jo allowed hai.

## Samasya samjho

- Har road ka gate cycle minute 0 se shuru hota hai.
- Poora crossing ek khule period me hona chahiye.
- Junction par rukna free aur unlimited hai.

> **Note:** `w > g` wali road kabhi use nahi ho sakti.

## Hal tak pahuncho

### Example 1: ek gate par intezaar

Road 3 minute ki hai; gate 5 khula aur 2 band. Minute 4 par pahunche to p = 4 aur 4 + 3 > 5, to minute 7 tak ruko aur 10 par pahuncho. Minute 2 par pahunche to turant ghuso aur 5 par pahuncho.

**Kyun ye example?** Isse dikhta hai ki thodi der se aane par poora cycle lag sakta hai.

### Brute force

Saari roads se times behtar karte raho jab tak kuch na badle. Lambe route par junctions jitne rounds lagte hain.

### Optimal

Rukna allowed hai, isliye kahin jaldi pahunchna kabhi bura nahi. Dijkstra ko yahi chahiye. Sabse kam time wala junction lo. Har road ka pehla allowed start nikalo: `(t mod c) + w ≤ g` ho to abhi, warna agle cycle ki shuruaat. `w` jodo aur padosi ko behtar karo.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ambulance-through-timed-gates-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: sirf ye check karna ki ghuste waqt gate khula hai, ya barabar wali crossing ko mana karna.

**Rukna allowed ho aur time sirf aage badhe, to Dijkstra chalta hai; bas edge cost ghadi par depend karti hai.**
