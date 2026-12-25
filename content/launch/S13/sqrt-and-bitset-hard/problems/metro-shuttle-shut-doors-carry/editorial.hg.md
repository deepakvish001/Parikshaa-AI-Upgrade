## Samasya

**`T` tak ke un minutes ko gino jinme shuttle aakhri platform par doors khol sakti hai.**

```text
Input      Output
4 2 1 12   3
OXX
O
2 3 2
1 2 1
1 3 2
2 3 1
```

Har platform ke baad ke minutes 2, 3, 4, phir 3, 6, phir 4, 6, 7, 9, phir 6, 9, 12 hain. Jawab 3 hai.

## Samasya samjho

- Sirf possible minutes ka set maayne rakhta hai, wahan kaise pahunche ye nahi.
- Jis train ko doors khule milein wo nahi rukti.
- `T` ke baad ke minutes turant hata sakte hain, kyunki waqt peeche nahi jaata.

> **Note:** Do tracks se set badhta rehta hai, isliye trains apne aap mil kar thodi si nahi reh jaati.

## Hal tak pahuncho

### Example 1: jodkar rukna

Minutes 2, 3 aur 4 band hon, aur trains minute 1 aur 3 par aayein. Minute 5 se 0 tak likhein to band mask 011100 hai aur rukne wali train 001000. Dono ka jod 100100 hai. Upar wala 1 minute 5 par hai, jo pehla khula minute hai. Doosra 1 band run ke andar hai, use hata dete hain. Minute 1 wali train wahin rehti hai. To shuttle 1 ya 5 par nikalti hai.

**Kyun ye example?** Run 3 minute ka hai, par humne uski lambai kahin use nahi ki.

### Brute force

Har minute ke liye haan ya na rakho aur dono tracks try karo: 30000 · 100000, yaani 3 billion steps.

### Optimal

Set ko `T + 1` bits ke number me likho. Ride karna `now << a | now << b` hai. Rukne ke liye `wall` band minutes hain. `(come & wall) + wall` me jis run ke andar train hai wo overflow karta hai, aur uska carry pehle khule minute par rukta hai. Bina train wala run waisa hi rehta hai, aur band minutes hatane par wo mit jaata hai. Har platform me `T / 64` words par kuch pass lagte hain.

## Code likho

Input padho, `doorMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:metro-shuttle-shut-doors-carry-run]]

Time complexity O(n · T / 64) hai aur extra space O(p · T / 64) hai.

Aam galti: word by word jodna aur words ke beech ka carry kho dena.

**Bits ko unke run ke ant tak dhakelne ka tez tareeka ek addition hai.**
