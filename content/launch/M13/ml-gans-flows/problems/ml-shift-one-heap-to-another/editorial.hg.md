## Samasya

**Ek dheron ke pattern ko doosre mein badalne ki sabse kam cost nikalo, ek baar daam doori ho aur ek baar uska square.**

```text
Input         Output
2             2.000000 2.645751
2 2           1.000000 1.000000
5.000 1.000
1 3
6.000 2.000
1 1
2 1
0.000 2.000
1 1
1.000
5
```

Sort karne par pehli taraf 1 par 0.75 aur 5 par 0.25 hai, doosri taraf 2 par 0.5 aur 6 par 0.5. Cuts 0.5, 0.75 aur 1 hain, aur gaps 1, 5 aur 1.

## Samasya samjho

- Har taraf apne total se divide hoti hai, isliye totals alag ho sakte hain.
- Ek dher kai targets mein bant sakta hai.
- Weight 0 wale dher ho sakte hain aur unse kuch nahi badalna chahiye.

> **Note:** Dono daamon ke liye wahi ek plan sabse achha hai. Sirf aakhri sum alag hai.

## Hal tak pahuncho

### Example 1: teen dher se ek

0, 4 aur 10 par weights 1, 2 aur 1 ke dher 4 par ek hi jagah jaate hain. Hisse 0.25, 0.5 aur 0.25 hain aur gaps 4, 0 aur 6. W1 = 1 + 0 + 1.5 = 2.5. W2 4 + 0 + 9 = 13 ka root hai, yaani 3.605551.

**Kyun ye example?** Means 4.5 aur 4 hain, sirf 0.5 door, jabki powder ko average 2.5 chalna padta hai.

### Brute force

Dono taraf ko barabar daanon mein todo, sort karo aur kram se jode banao. Totals millions mein hon to daanon ki ginti bahut badi ho jaati hai.

### Optimal

Do raaste katte hon to targets badalne se cost kabhi nahi badhti, doori par bhi aur uske square par bhi. Isliye powder ka kram bana rehta hai aur plan tay hai. Har taraf ko sort karo aur running sums banao. Dono ke steps ko cuts ki ek sorted list mein daalo. Do cuts ke beech saara powder ek x se aata hai aur ek y par jaata hai, aur `searchsorted` dono dhoondh leta hai. Hissa guna gap jodo, aur hissa guna gap ka square.

## Code likho

Input padho, `shift_cost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: Positions ko sort karna par weights ko unke saath nahi. Jawab theek lagta hai par galat hota hai.

**Ek line par sort karna hi poora plan hai.**
