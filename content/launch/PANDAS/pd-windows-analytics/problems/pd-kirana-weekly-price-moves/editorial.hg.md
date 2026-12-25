## Samasya

**Har report ko usi shop ki pichhli report se compare karo aur us shop ka running total rakho.**

```text
Input      Output
1          NaN NaN 100
4          NaN NaN 50
chai 100   50 50.0000 250
atta 50    -30 -60.0000 70
chai 150
atta 20
```

Chauthi row `atta` 20 hai aur pichhla `atta` 50 tha, to change -30 aur total 70.

## Samasya samjho

- Shops ki rows mili hui hain, to "pichhla" matlab shop ke andar pichhla.
- Output input ke order mein hi rehta hai.

> **Note:** shop ki pehli report ke paas compare karne ko kuch nahi hota.

## Hal tak pahuncho

### Example 1: do shops baari baari

Tea 10, rice 4, tea 15 lo. Pehli do rows pehli reports hain, to change missing hai aur totals 10 aur 4. Teesri row phir tea hai: wo 10 ko dekhti hai, change 5, percent 50 aur total 25.

**Kyun ye example?** theek upar wali row rice hai, isse pata chalta hai ki grouping kyun zaroori hai.

### Brute force

Do dictionaries wala simple loop, ek pichhle amount ke liye aur ek har shop ke total ke liye, bhi ek pass mein chalta hai. pandas mein galti ye hoti hai ki har shop ke liye frame dobara filter karo, jiska kharch rows gune shops hai.

### Optimal

`groupby("shop")["amount"]` par `shift`, `diff` aur `cumsum` har group ke andar chalte hain aur original rows ke saath aligned column dete hain. Percent amount ko shifted amount se divide karke ek ghatane se milta hai. Pichhli value na ho to result apne aap NaN hota hai.

## Code likho

Input padho, `shop_moves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poore column par `diff` lagana, jisse ek shop padosi shop se compare ho jaati hai.

**Peeche dekhne se pehle group karo.**
