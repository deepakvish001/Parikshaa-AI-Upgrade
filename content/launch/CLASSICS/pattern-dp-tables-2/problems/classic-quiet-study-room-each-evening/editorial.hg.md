## Samasya

**Har shaam ek room chuno, lagataar do baar wahi room nahi, aur total shor sabse chhota ho.**

```text
Input   Output
3 3     6
2 5 9
8 1 4
6 7 3
```

Room 0, 1 aur 2 ka shor 2, 1 aur 3 hai, jinka jod 6 hai. Koi aur allowed choice isse chhoti nahi hai.

## Samasya samjho

- `noise[i][j]` shaam `i` par room `j` ka shor hai.
- Sirf lagataar shaamon me room alag hona zaroori hai.
- Total karib `5 · 10^10` tak ja sakta hai, isliye 64-bit number use karo.

> **Note:** Har shaam sabse shaant room lena safe nahi hai, kyunki wo kal ke bahut shaant room ko rok sakta hai.

## Hal tak pahuncho

### Example 1: do shaam aur teen room

Shaamein 3 1 8 aur 9 2 7 lo. Pehli shaam ke baad best total room 1 ka 1 hai, aur second best 3. Doosri shaam room 0 ko 9 + 1 = 10 milta hai, room 1 ko 2 + 3 = 5 kyunki best usi ka hai, aur room 2 ko 7 + 1 = 8. Jawab 5 hai.

**Kyun ye example?** Pehli shaam ka sabse shaant room doosri shaam ka bhi sabse shaant hai, isliye yahan niyam ka asar dikhta hai.

### Brute force

Rooms ki har list try karo aur jisme lagataar wahi room ho use chhod do. Har step par kam se kam 2 rooms hon to lists har shaam double hoti hain, isliye 100 shaamein bhi bahut zyada hain.

### Optimal

Room `j` par khatam hone wala sabse chhota total aaj ka shor plus kal ke baaki rooms ka sabse chhota total hai. Ek room ko chhod kar sabke liye wo kal ka best total hi hai. Sirf best wale room ko second best lena padta hai. Isliye har shaam teen cheezein rakho: best, uska room aur second best. Phir har cell par constant kaam hota hai.

## Code likho

Input padho, `leastNoise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-quiet-study-room-each-run]]

Time complexity O(n · m) hai aur extra space O(1) extra hai.

Aam galti: har room ke liye kal ke saare rooms scan karna. Jawab sahi aata hai, par 50000 rooms par billions steps lagte hain.

**Jab sirf ek choice mana ho, to sabse achhe do jawab kaafi hote hain.**
