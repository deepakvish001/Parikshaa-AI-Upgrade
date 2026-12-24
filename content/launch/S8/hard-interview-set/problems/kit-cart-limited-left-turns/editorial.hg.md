## Samasya

**T tak kam se kam moves batao jab left turns limited hain aur ulta mudna namumkin hai.**

```text
Input   Output
3 3 0   6
S..
##.
T..
```

Cart do baar east jaati hai, right mud kar do baar south, aur right mud kar do baar west. Chhe moves, koi left turn nahi.

## Samasya samjho

- Mudna aur uske baad ka step ek move hai.
- Left aur right cart ki apni direction se dekhe jaate hain.
- Pehli move apni marzi ki hai.

> **Note:** Ek hi cell par alag direction se dobara aa sakte hain.

## Hal tak pahuncho

### Example 1: ek kona jahan left turn lagta hai

2 by 2 grid me S upar left aur T neeche right. East phir south jaane me right turn lagta hai: 2 moves. South phir east me left turn lagta. To K = 0 par bhi jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki moves ka order tay karta hai ki turn left hai ya right.

### Brute force

t moves ke baad ki saari states rakho aur t badhao. Purani states baar baar aati hain.

### Optimal

Cart aage kya kar sakti hai ye uski cell, direction aur use kiye tokens par depend karta hai. Is teen ko graph ka ek point maano. Har move ki cost 1 hai, to breadth first search pehli baar T par pahunchne wali state dhoondti hai. States zyada se zyada 150 · 150 · 4 · 6 hain. Grid ke chaaron taraf deewar lagane se range checks bachte hain.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kit-cart-limited-left-turns-run]]

Time complexity O(R · C · K) hai aur extra space O(R · C · K) hai.

Aam galti: sirf cells, ya cells aur directions ko visited maanna. Kam tokens wali baad ki state hi shayad manzil tak pahunche.

**Jab aage ka haal position se zyada cheezon par depend kare, to wo cheez state me daalo.**
