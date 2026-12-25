## Samasya

**Gharon ki range me sender se baad wale receiver tak sabse keemti deal nikalo, jab daam badalte rehte hain.**

```text
Input     Output
4 3 2     11
9 1 4 0   3
0 2 3 8
2 1 4 0
1 4 0 1
2 2 4 0
```

Ghar 1 9 bhejta hai aur ghar 4 ko 8 milta hai. Teen spans 6 units khaate hain, to 11 bachta hai.

## Samasya samjho

- Type 1 event ek ghar ke dono daam badalta hai.
- Type 2 event sirf ghar `l` se `r` tak ka hai, sender receiver se pehle.
- Loss har span par `c` hai, to door jaane par badhta hai.

> **Note:** Loss `i` aur `j` ko ek saath baandhta hai. Pehle inhe alag karo, phir halves merge karo.

## Hal tak pahuncho

### Example 1: chaar ghar

`c = 1` lo, send daam 6, 1, 7, 2 aur receive daam 0, 5, 1, 4. Sender terms `s + i` 7, 3, 10, 6 hain (i 1 se). Receiver terms `w - j` -1, 3, -2, 0 hain. i pehle wale best pairs: ghar 3 ka 10 aur ghar 4 ka 0, ya ghar 1 ka 7 aur ghar 2 ka 3. Dono 10 dete hain.

**Kyun ye example?** Do sabse bade terms sahi order me nahi hain, to order matter karta hai.

### Brute force

Har sawaal par saare pairs try karo. 20000 gharon ki range me karib 20 crore pairs hain, aur sawaal bahut hain.

### Optimal

Value ko `(s[i] + c*i) + (w[j] - c*j)` likho. Left aur right half wale node me best deal left ke andar hai, right ke andar hai, ya left se shuru hokar right par khatam hoti hai. Aakhri case me left ka sabse bada sender term aur right ka sabse bada receiver term lo. To node ko teen numbers chahiye. Sawaal ke liye range dhakne wale nodes left se right order me lo aur isi rule se merge karo. Change ek leaf aur uske parents update karta hai.

## Code likho

Input padho, `bestDeals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:solar-sender-receiver-line-los-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: right side ke nodes ulte order me jodna. Ye merge symmetric nahi hai.

**Formula ko i wale aur j wale hisse me todo, to merge aasaan ho jaata hai.**
