## Samasya

**Depot se depot tak aisi ride me kam se kam roads batao jisme koi road do baar na aaye.**

```text
Input   Output
7 8     5
1 2
1 3
2 4
3 5
4 5
4 6
6 7
7 4
```

Points 4 aur 5 alag pehli roads se milte hain, 2 se aur 3 se. Unke beech wali road 5 roads ka round poora karti hai.

## Samasya samjho

- Jawab kam se kam 3 hai, kyunki ek road do baar nahi chal sakte.
- Jo ring depot se nahi guzarti wo kaam nahi aati.
- `-1` matlab har bahar jaane wale raaste ka lautne ka ek hi raasta hai.

> **Note:** Aisa sabse chhota round kisi point par do baar nahi jaata, to wo point 1 se guzarne wala loop hai.

## Hal tak pahuncho

### Example 1: depot par do rings

Roads 1-2, 2-3, 3-1 aur 1-4, 4-5, 5-6, 6-1 lo. Pehli ring road 2-3 se band hoti hai, 1 + 1 + 1 = 3. Doosri 4 deti hai. Jawab 3.

**Kyun ye example?** Alag size ki do rings dikhati hain ki sabse chhoti band karne wali road lete hain.

### Brute force

Depot se har wo path aazmao jo kisi point par do baar na jaaye. Paths ki ginti exponential badhti hai.

### Optimal

Depot se ek breadth-first search chalao. Har point ko doori aur ek label milta hai: depot ka wo padosi jisse uska path shuru hota hai. Depot se door road `u-v` ke labels alag hon to do paths sirf depot share karte hain, to wo `dist[u] + dist[v] + 1` ka round band karti hai. Sabse chhote round me aisi road hamesha hoti hai, to sabka minimum jawab hai.

## Code likho

Input padho, `shortestRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-courier-round-from-th-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: search me ring band karne wali koi bhi road le lena. Dono siron ka label same ho to dono paths pehli road share karte hain, jo do baar use ho jaayegi.

**Search ki branches par label lagao; do branches ke beech ki road start se guzarne wala loop banati hai.**
