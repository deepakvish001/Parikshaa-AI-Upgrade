## Samasya

**Cashier ki keys follow karo aur har key ke baad bill total print karo.**

```text
Input   Output
7       40
S 40    65
S 25    40
V       0
V       40
B       50
S 10    50
B
```

Do scan ke baad total 65 hai. Do void se 40 aur phir 0. B se 40 wapas. 10 ke naye scan se 50, aur aakhri B ke paas lautane ko kuch nahi.

## Samasya samjho

- `V` bill se hataata hai, `B` wapas jodta hai.
- Scan void items ki yaad mita deta hai.
- Bekaar keys par bhi ek line print hoti hai.

> **Note:** Line ko pehle letter se padho. Number sirf `S` ke saath aata hai.

## Hal tak pahuncho

### Example 1: do items, ek void, ek wapsi

`S 6`, `S 2`, `V`, `B`, `V` se totals 6, 8, 6, 8, 6 aate hain.

**Kyun ye example?** Wahi item bahar, andar aur phir bahar jaata hai, to dono dher kaam aate hain.

### Brute force

Items ek list me rakho aur har key ke baad sab jodo. 80000 scans me ye 3 billion se zyada additions hain. Chhote tests ke liye ye theek pehla submit hai.

### Optimal

`bill` aur `gone` stacks hain, kyunki hamesha sabse naya item hi hilta hai. `S` `bill` par daalta hai aur `gone` khaali karta hai. `V` ek item `gone` me, `B` ek wapas. `total` sirf us price se badlo.

## Code likho

Input padho, `billTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-shop-void-and-return-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: scan par `gone` khaali karna bhoolna. Jab tak scan ke baad `B` na aaye, sab sahi dikhta hai.

**Undo aur redo do stacks hain, aur naya action redo wala saaf karta hai.**
