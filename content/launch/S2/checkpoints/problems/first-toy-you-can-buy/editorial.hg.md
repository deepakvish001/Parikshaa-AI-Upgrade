## Samasya

**Shelf par pehla khilona dhoondho jiska price paise se zyada na ho, aur bache paise.**

```text
Input               Output
5 100               4 20
250 180 101 80 40
```

Prices 250, 180 aur 101 sab 100 se zyada hain. Chautha price 80 chalta hai. To position 4 hai aur bache paise 100 - 80, yaani 20.

## Samasya samjho

- `price` shelf ke order me hai.
- Theek `money` wala khilona khareeda ja sakta hai.
- Doosra number khareedne ke baad bacha paisa hai.

> **Note:** Wo pehla fit hone wala khilona leti hai, sabse achha ya sabse sasta nahi.

## Hal tak pahuncho

### Example 1: chhoti si shelf

`money = 40` aur prices 55, 40, 10 lo. Pehla khilona 55 ka hai, mehenga. Doosra 40 ka hai, jo chalta hai, to position 2 aur bacha 0. Teesra khilona check hi nahi hota.

**Kyun ye example?** Isme barabar price wala case hai aur dikhta hai ki search jaldi ruk jaati hai.

### Brute force

Jitni positions wo le sakti hai unki list banao aur pehli lo. Sahi hai, lekin poori shelf padhta hai aur bekaar list rakhta hai.

### Optimal

Positions ko left se right check karo. `money` se zyada na hone wale pehle price par position aur difference lautao. Loop poora ho jaaye to -1 aur poore paise lautao. Sabse bure case me har khilona ek baar check hota hai.

## Code likho

Input padho, `firstToy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-toy-you-can-buy-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: khilona milne ke baad bhi chalte rehna, jisse aakhri wala milta hai.

**Pehla match milte hi return karo.**
