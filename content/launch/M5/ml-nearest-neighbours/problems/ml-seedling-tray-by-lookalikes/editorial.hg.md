## Samasya

**Nayi row ko wo class do jo uski `k` sabse paas ki jaani hui rows mein sabse zyada hai.**

```text
Input    Output
2        0 2
5 2 3    1 1
10 4 0
12 5 0
20 9 1
22 8 1
14 6 1
13 6
4 1 2
10 3
20 1
30 2
40 0
25
```

Case 1 mein teen sabse paas ki rows 4, 1 aur 0 hain. Sabse paas wali tray 1 kehti hai, par baaki do tray 0 kehti hain, isliye tray 0 do vote se jeetti hai.

## Samasya samjho

- `X` mein har jaane hue paudhe ki ek row hai aur har naap ka ek column.
- `k` batata hai ki kitni rows vote dengi, ye nahi ki trays kitni hain.
- Do alag ties hain: distance mein aur vote mein. Dono ka apna rule hai.

> **Note:** Pehle se kuch seekha nahi jaata. Jaani hui rows khud hi model hain, aur saara kaam sawaal aane par hota hai.

## Hal tak pahuncho

### Example 1: sirf height

Jaani hui heights 5 (tray 1), 9 (tray 0), 11 (tray 0), 30 (tray 1), khoya paudha 8, `k = 3`. Distances 3, 1, 3 aur 22 hain. Rows 1, 0 aur 2 vote deti hain: tray 0, tray 1, tray 0. Tray 0 do vote se jeetti hai.

**Kyun ye example?** Isme barabar distance hai, 3 aur 3, jo nuksaan nahi karti kyunki dono rows andar aa jaati hain.

### Brute force

`k` baar sabse paas ki bachi hui row dhoondho. Har khoj saari rows padhti hai, isliye 20,000 rows mein 10,000 voters ke liye 200 million steps lagte hain.

### Optimal

Poori table se `q` ghatao, square karo aur har row mein jodo. Root se kram nahi badalta, isliye use chhod do aur exact poore numbers rakho. Indices ka stable sort barabar rows ko index ke kram mein rakhta hai. Pehle `k` ki trays gino; pehli sabse badi ginti sabse chhote tray number ki hoti hai.

## Code likho

Input padho, `tray_for` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Vote tie ka faisla sabse paas wali row se karwana. Wo bhi ek rule ho sakta hai, par yahan wo nahi maanga gaya.

**Distance, kram, ginti: aur jahan do cheezein barabar hon, wahan ek saaf rule.**
