## Samasya

**Gole par tasveerein ghumti hain, mirror hoti hain aur badli jaati hain, aur batana hai ki kaun kahan hai.**

```text
Input   Output
5 6     4
1 2 0   4
4 1 0   1
2 0 0
3 1 5
4 1 0
5 4 0
```

Move ke baad places par 4 5 1 2 3 hain, to pehla jawab 4 hai. Mirror se 3 2 1 5 4, places 1 aur 5 ki adla-badli se 4 2 1 5 3, to place 1 par 4 hai aur tasveer 4 place 1 par hai.

## Samasya samjho

- Move aur mirror har tasveer ki place badalte hain.
- Adla-badli sirf do tasveeron ko badalti hai.
- Sawaal dono taraf ke hain: place se tasveer aur tasveer se place.

> **Note:** k places ka move, k mod n places ke move jaisa hi hai.

## Hal tak pahuncho

### Example 1: Chaar ka gola

1 2 3 4 lo aur mirror karo: 4 3 2 1. 1 se move karo: 1 4 3 2. Hamare form me index i place (d·i + off) mod 4 par hai, d = -1. Mirror off ko 3 karta hai, move use 0 karta hai. Index 0 place 1 par aur index 1 place 4 par hai, jo sahi hai.

**Kyun ye example?** Ye dikhata hai ki moves aur mirrors ke kisi bhi mel ke baad do numbers poora gola bata dete hain.

### Brute force

Asli list rakhne par move, mirror ya search me n steps lagte hain. 60000 commands aur 100000 tasveeron par ye kai arab steps hain.

### Optimal

pic (index se tasveer) aur at (tasveer se index) ko moves aur mirrors me mat chhedo. d aur off rakho, jahan place = (d·index + off) mod n, 0 se ginte hue. Move off me k jodta hai. Mirror place P ko n-1-P par bhejta hai, to d ka sign palatta hai aur off n-1-off banta hai. Ulta map hai index = d·(place - off) mod n.

## Code likho

Input padho, `runShow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:planetarium-picture-ring-show-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: Mirror par sirf disha badalna, ya bhool jaana ki C++ aur Java me negative number ka remainder negative hota hai.

**Jab sab ek saath hilta hai, to sab ki jagah origin ko hilao.**
