## Samasya

**Budget ke andar sabse zyada stars wala game chuno, barabari me pehle price aur phir jagah dekho.**

```text
Input   Output
5 500   4
300 3
900 5
450 4
400 4
200 2
```

Game 2 ka price 900 hai, 500 se zyada, to wo bahar. Games 1, 3, 4 aur 5 budget me hain. Unme sabse zyada 4 stars hain, games 3 aur 4 ke. Game 4 ka price 400 hai, 450 se kam.

## Samasya samjho

- Har game `price` aur `stars` ki ek jodi hai.
- Theek `budget` price wala game chalta hai.
- Jawab list me jagah hai, 1 se gini hui.

> **Note:** Stars compare karne se pehle budget check hota hai.

## Hal tak pahuncho

### Example 1: teen games aur ek barabari

Budget 100 aur games lo: 80 me 3 stars, 70 me 3 stars, aur 70 me 3 stars. Game 1 pehla best hai. Game 2 ke stars barabar aur price kam hai, to wo best banta hai. Game 3 ke stars aur price dono barabar hain, to kuch nahi badalta. Jawab 2 hai.

**Kyun ye example?** Isme dono tie rules ek saath lagte hain.

### Brute force

Budget me aane wale games jama karo, stars zyada se kam, phir price, phir number se sort karo aur pehla lo. Sahi aur aasaan hai, lekin ek choice ke liye sort zyada kaam hai.

### Optimal

`best` rakho jo shuru me -1 hai. Har game ke liye, budget se mehenga ho to chhodo. Warna use lo jab abhi koi best na ho, ya uske stars zyada hon, ya stars barabar aur price strictly kam ho.

## Code likho

Input padho, `bestGame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-board-game-for-budget-run]]

Time complexity O(n) hai aur extra space O(n) for the records hai.

Aam galti: price ke liye `<=` lagana, jisse do barabar games me baad wala mil jaata hai.

**Poori barabari me strict comparison pehle wale ko bachata hai.**
