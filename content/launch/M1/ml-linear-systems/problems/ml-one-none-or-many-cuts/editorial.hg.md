## Samasya

**Clues ki parchi padho aur batao ki cuts tay hain, namumkin hain, ya kuch azaad hain.**

```text
Input      Output
3          one 4.500000 2.500000
2 2        none
1 1 7      many 2
1 -1 2
2 2
1 2 4
2 4 9
2 3
1 1 0 5
2 2 0 10
```

Pehli parchi dono cuts ko 4.5 aur 2.5 par tay karti hai. Doosri ek hi sum ko ek saath 8 aur 9 chahti hai. Teesri ek hi baat do baar kehti hai.

## Samasya samjho

- `m` clues matlab `m` nayi khabrein nahi: kuch doosron ko dohrate hain.
- Contradiction sabse upar hai, tab bhi jab clues cuts se kam hon.
- Azaad number cuts ginta hai, isliye wo `n` se naapa jaata hai.

> **Note:** Yahi teen cases tay karte hain ki straight-line model ke weights ka ek hi best set hai ya anginat barabar set.

## Hal tak pahuncho

### Example 1: teen clues ki parchi

Clues x + y = 3, x + 2y = 5 aur 2x + 3y = 8. Doosre se pehla ghatao: y = 2. Teesre se pehle ka do guna ghatao: phir y = 2. Inhe ghatao: 0 = 0. Do cuts ke liye do rows kaam aayi, isliye ek jawab: x = 1, y = 2. Aakhri target 9 hota to ant mein 0 = 1 aata: none.

**Kyun ye example?** Isme ek clue zyada hai, phir bhi jawab ek hi hai.

### Brute force

Whole numbers mein cross-multiply karo, jo exact hai. Har step par numbers ke digits badhte hain, isliye har step pichhle se mehnga hota hai.

### Optimal

Columns par chalo. Column mein bacha sabse bada number zero ho to column chhodo par row wahi rakho. Warna swap karo, divide karo aur column saaf karo. Phir bache hue targets dekho, aur kaam aayi rows ko `n` se milao.

## Code likho

Input padho, `read_the_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n min(m, n)) hai aur extra space O(m n) hai.

Aam galti: Khaali column ke baad agli row par chale jaana. Tab us row ka clue kabhi kaam nahi aata, aur ginti galat hoti hai.

**Pehle contradiction poochho, phir nayi baat kehne wale clues gino.**
