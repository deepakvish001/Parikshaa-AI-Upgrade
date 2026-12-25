## Samasya

**Stop 1 se stop n tak sabse kam rides batao jab har ride ke baad company badalni padti hai.**

```text
Input       Output
5 4         3
1 2 1 2
1 2 2 5
2 3 2 3 4
1 2 4 5
```

Ride 1 se stop 2, ride 2 company 2 se stop 4, ride 3 se stop 5. Stop 2 se seedha route phir company 1 ka hai.

## Samasya samjho

- Route stops ka ek set hai; ek ride unme se koi bhi do jod sakti hai.
- Agli ride ke liye sirf aakhri company matter karti hai.
- Jahan chadhe wahin utar sakte ho.

> **Note:** Graph sirf stops ka nahi hai. Wahi stop alag aakhri company ke saath alag haalat hai.

## Hal tak pahuncho

### Example 1: baad wala arrival jeetta hai

Stop 4 company 1 se ek ride door hai, aur company 2 se teen ride door. Aakhir ka raasta stop 4 se company 1 me nikalta hai. Isliye pehla arrival bekaar hai, aur jawab 4 rides hai.

**Kyun ye example?** Har stop ko ek baar visit karne wali search yahan -1 degi.

### Brute force

Stop aur company ka har joda rakho. 60000 companies ke 60000 routes wala busy stop tab 60000 baar scan hota hai, jo bahut slow hai.

### Optimal

Stop aur aakhri company ke jodon par breadth first search chalao. Do baatein ise chhota rakhti hain. Pehli, har route ek hi baar lo: jo pehli state us par chadh sakti hai, wo uske har stop ko us company ka best time deti hai. Doosri, stop ko sirf pehli company aur pehli alag company chahiye. Pehla arrival apni company chhod kar har route kholta hai, aur doosra baaki. Isliye har stop zyada se zyada do baar scan hota hai.

## Code likho

Input padho, `minRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loop-bus-change-company-rides-run]]

Time complexity O(n + m + L) hai aur extra space O(n + m + L) hai.

Aam galti: card ke mana karne par bhi route ko used mark karna, ya ek hi company ke do arrivals rakhna.

**Pichhli chaal par niyam ho, to do alag kism ke best arrivals rakho.**
