## Samasya

**Bahut saari slips check karo, kharab ko poora reject karo aur phir bhi kaam poora karo: kaise?**

```text
Input         Output
3 3           line 2: room
1:500,2:300   accepted 2
3:100,4:50    total 1050
3:250         rooms 500 300 250
```

Slip 1 500 aur 300 jodti hai. Slip 2 mein 3 rooms mein se room 4 hai, isliye uska kuch nahi judta. Slip 3 250 jodti hai. Total 1050 hai.

## Samasya samjho

- Ek slip ek unit hai: ya uske saare items gine jaate hain ya ek bhi nahi.
- Reason baayein se pehle kharab item ka hota hai.
- Commas ke beech ya baad ka khaali item `format` error hai.

> **Note:** jab ek se zyaada cheez galat ho, to teeno checks ka order reason tay karta hai.

## Hal tak pahuncho

### Example 1: shuruaat achhi, ant kharab

`R = 2` aur slip `1:100,2:x` lo. Pehla item sahi hai, isliye wo list mein alag rakha jaata hai. Doosra amount par fail hota hai aur `amount` message ke saath throw karta hai. Control `catch` mein jaata hai, list phenk di jaati hai, aur room 1 waisa hi rehta hai. Loop agli slip par jaata hai.

**Kyun ye example?** pehla item theek hai, phir bhi use ginna nahi hai.

### Brute force

Har item ko haan ya na wale functions se jaancho, pehla reason rakho, phir jodne ke liye slip dobara ghoomo. Sahi hai, par wahi parsing do baar likhni padti hai.

### Optimal

Slips par loop chalao aur loop ke andar `try` rakho. Slip ko `split(",", -1)` se todo taaki khaali items bhi bachein. Har item mein colon, room aur amount check karo, aur reason ke saath `IllegalArgumentException` throw karo. Pairs ko list mein jama karo. `paid` mein tabhi jodo jab aakhri item bhi pass ho jaaye. `catch` message likh leta hai.

## Code likho

Input padho, `enter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(n) hai.

Aam galti: item padhte hi jod dena, `split(",")` use karna jo aakhri khaali item gira deta hai, ya poore loop ko ek `try` mein lapetna.

**Pehle poora record validate karo, phir data badlo.**
