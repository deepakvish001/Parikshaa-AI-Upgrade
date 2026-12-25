## Samasya

**Hero ki bachi health galat nikaalne wale game program ko theek karo.**

```text
Input      Output
100 3 10   Health left: 70
```

Hero 100 se shuru karta hai. 10 wale teen hits 30 le jaate hain, to 70 bachti hai.

## Samasya samjho

- Pehla number shuru ki health hai.
- Doosra batata hai hero ko kitni baar maara gaya.
- Teesra ek hit ka damage hai.

> **Note:** Hits kabhi health se zyada nahi lete, to jawab 0 se neeche nahi jaata.

## Hal tak pahuncho

### Example 1: ek kamzor dushman

Maan lo input `50 2 5` hai. 5 wale do hits 10 le jaate hain, to 40 bachti hai. Buggy program pehle 50 minus 2 yaani 48 karta hai, phir 5 se multiply karke 240 deta hai. Hit se health badh nahi sakti, to jod ghata galat hai.

**Kyun ye example?** Galat jawab shuru ki health se bada hai, isliye bug aasaani se pakda jaata hai.

### Brute force

Health se shuru karo aur har hit ke liye damage ek baar ghatao. Zyada se zyada 20 hits hain to ye tez hai aur jawab check karne ka achha tarika hai.

### Optimal

Total damage `hits * damage` hai, aur bachi health `health - hits * damage`. Starter me `health - hits` par brackets hain, to wo hissa pehle hota hai. Wo brackets hata do. Tab multiplication subtraction se pehle hota hai, jo hume chahiye.

## Code likho

Input padho, `main` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:game-health-after-hits-bug-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: kisi doosri galat jagah nayi brackets lagana. Theek ki hui line ko bina hit wale case se check karo.

**Brackets tay karte hain ki pehle kya hoga.**
