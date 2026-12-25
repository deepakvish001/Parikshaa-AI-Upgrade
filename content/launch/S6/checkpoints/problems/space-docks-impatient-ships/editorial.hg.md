## Samasya

**Docks simulate karo aur chale gaye ships aur sabse busy dock batao.**

```text
Input   Output
4 2 3   1 2
0 10
1 4
2 5
3 2
```

Pehle do ships dock 1 aur 2 le lete hain. Teesra dock 2 book karta hai aur 3 minute rukta hai, jo allowed hai. Chautha 7 rukta, to chala jaata hai. Dock 2 ne 2 ships serve kiye.

## Samasya samjho

- Jo dock minute `a` par khatam hota hai wo minute `a` wale ship ke liye khaali hai.
- Theek `w` ka wait chalta hai.
- Book hue dock ka naya end purana end plus `d` hota hai.

> **Note:** Ek dock par bahut bookings hon to end time karib 5·10^10 tak ja sakta hai, isliye 64-bit number lo.

## Hal tak pahuncho

### Example 1: ek dock, chhoti line

Ek dock, `w = 3`, ships (0, 5), (3, 4), (4, 1) lo. Pehla 5 par khatam. Doosra 2 minute rukta hai aur 9 par khatam. Teesre ko 5 rukna padta, to chala jaata hai. Ek ship gaya, dock 1 sabse busy.

**Kyun ye example?** Isse dikhta hai ki rukne wala ship baad walon ke liye dock ka end time aage badha deta hai.

### Brute force

Har dock ka end time list me rakho aur har ship par scan karo. 50000 docks aur ships par arabon checks hote hain.

### Optimal

Khaali dock numbers ek min-heap me, aur busy docks (end, number) doosre me. Arrival se pehle khatam docks ko free heap me daalo. Khaali ho to sabse chhota number lo; warna busy top dekho, ya to book karo ya ship ko jaane do. Har dock ke serve hue ships gino.

## Code likho

Input padho, `portReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:space-docks-impatient-ships-run]]

Time complexity O((n + k) log k) hai aur extra space O(k) hai.

Aam galti: dono cases ke liye end time wala ek hi heap rakhna. Tab bade number wala khaali dock chhote se jeet sakta hai.

**Do alag order chahiye to do heaps rakho.**
