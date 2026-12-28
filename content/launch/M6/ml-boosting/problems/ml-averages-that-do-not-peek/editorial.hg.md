## Samasya

**Har purane loan ko uske trade mein chhoote loans ka wo hissa do jo us loan ki subah pata tha.**

```text
Input             Output
1                 0.500000 0.250000 0.250000 0.500000 0.166667 0.500000
6 3 0.2500 2.00   0.583333 0.125000 0.250000
4 9 4 4 9 4
3 1 1 3 2 5
1 0 1 0 0 1
4 9 5
```

Din 3 ke trade 4 wale dono loans sirf din 1 ka chhoota loan dekhte hain, isliye dono ko 0.5 milta hai, jabki ek chhoota aur ek chukaya gaya.

## Samasya samjho

- Kya pata hai, ye `day` tay karta hai; rows ka kram kuch nahi batata.
- Ek hi trade aur din ke loans ka code hamesha ek hota hai.
- Bina history wale trade ko theek `prior` milta hai.

> **Note:** Jo trade ek baar dikha, usmein starter chhoote loan ko bada aur chukaye loan ko chhota code deta hai. Model bas jawab wapas padh leta hai.

## Hal tak pahuncho

### Example 1: ek kam milne wala trade

Prior 0.2, a = 1. Ek bunkar ka iklauta loan chhoota. Starter kehta hai (1 + 0.2) / 2 = 0.6; chukaya hota to 0.1. Imaandaar code dono mein 0.2 hai.

**Kyun ye example?** Ek loan hi kaafi hai ye dekhne ko ki code apne jawab par nirbhar nahi hona chahiye.

### Brute force

Har loan ke liye register mein chalo aur usi trade ke chhote din wale loans gino. 40,000 loans par ye 1.6 billion steps hain.

### Optimal

Trade se, phir day se sort karo. (trade, day) group ke pehle loan tak ka running sum, minus trade ki shuruaat ka sum, theek wahi jawab rakhta hai jo pata the. Group ke saare loans wahi ek jagah padhte hain. Naye loans poore sums use karte hain.

## Code likho

Input padho, `trade_codes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + q) hai aur extra space O(n) hai.

Aam galti: Sirf loan ka apna jawab ghatana. Usi subah ke padosi loans tab bhi andar reh jaate hain.

**Training row sirf wahi jaan sakti hai jo uske waqt pata tha.**
