## Samasya

**Pieces ki short list ko dobara score karo, jo aaye use pack karo, aur sabse achhe prompt ke dono siron par rakho.**

```text
Input             Output
1                 5 1 2
4 2 2 2 3 8 1 1
1 0 0 1
9 1 2 3 0 0 2
7 1 1 4 3 9 9
5 2 2 1 1 2 -1
2 3 1 9 9 0 0
```

Piece 1 mein sirf ek asli word hai, `4 3`, isliye uska score 4 + 3 = 7 hai aur wo pehle jaata hai. Piece 0 usi kitaab ka hai, isliye phir piece 2 aata hai.

## Samasya samjho

- Doosri nazar sirf short list ke pieces ko milti hai.
- Piece ki sirf pehli `count[i]` rows words hain; har ek ek token bhi ginti hai.
- Jo piece na aaye use chhod kar aage badhte hain.

> **Note:** Quick score sirf short list aur ties ke liye kaam aata hai.

## Hal tak pahuncho

### Example 1: ek word, do pieces

Question mein ek hi word 2 hai. Piece A ke asli words −3 aur −1 hain aur ek bacha hua 0. Uske dot products −6, −2 aur 0 hain, par sirf pehle do ginte hain: score −2. Piece B ka word −0.5 hai, score −1. Isliye B, A se aage hai.

**Kyun ye example?** Bacha hua word ginta to A ko 0 milta aur wo galat jeet jaata.

### Brute force

Chaar loops har case mein 500 · 40 · 12 · 8, yaani lagbhag 2 million multiplications seedhe Python mein karte hain.

### Optimal

Ek matrix product (pieces, rows, question words) shape ka array deta hai. Jo row asli nahi, wahan sabse chhota whole number rakho, rows par maximum lo aur question ke words par sum. Stable sort se ek baar sort karo, taaki ties short list ka kram rakhen. Phir kharch hue tokens aur har kitaab ki ginti ke saath neeche chalo.

## Code likho

Input padho, `pack_bag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · L · a · d + n log n) hai aur extra space O(m · L · a) hai.

Aam galti: Bachi rows par 0 likh dena. Maximum ke liye zero neutral nahi hai: wo har negative score ko hara deta hai.

**Maximum ke liye neutral value wo hai jo hamesha haarti hai.**
