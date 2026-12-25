## Samasya

**Paise wali amounts ko sign, comma aur do decimals ke saath rupaye mein kaise print karein?**

```text
Input           Output
3               +2,500.50 2,500.50
250050 -100 0   -1.00 2,499.50
                +0.00 2,499.50
```

Pehli entry `2,500.50` rupaye hai, doosri `1.00` ghata deti hai, aur zero entry `+0.00` likhi jaati hai.

## Samasya samjho

- Input paise mein hai, isliye format se pehle 100 se divide karo.
- Zabardasti wala `+` sirf change ko chahiye.

> **Note:** comma sirf rupaye wale hisse ko group karta hai, decimals ko nahi.

## Hal tak pahuncho

### Example 1: ek bikri aur ek payment

Entries `7500000` aur `-25` lo. Pehli `75000` rupaye hai, `+75,000.00` likhi jaati hai, aur balance `75,000.00`. Doosri `-0.25` hai, aur balance `74,999.75` ho jaata hai. Commas apne aap aate hain, aur minus sign bina maange aata hai.

**Kyun ye example?** ek number ko comma chahiye aur ek rupaye se chhota hai, isliye format ke dono hisse kaam aate hain.

### Brute force

Whole-number division se rupaye aur paise alag karo, phir rupaye ke digits ko teen teen mein kaato. Chalta hai, par negative numbers mein dhyan chahiye, kyunki `-5 // 100` `-1` hota hai.

### Optimal

Colon ke baad wala format sab kar deta hai: `+` sign zaroor lagata hai, `,` digits group karta hai aur `.2f` do decimals rakhta hai. To change par `+,.2f` aur balance par `,.2f`. Yahan amounts itni chhoti hain ki float har paisa sahi dikhata hai.

## Code likho

Input padho, `account_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `+` haath se sirf positive values par jodna, jisse zero change ka sign gayab ho jaata hai.

**Sign, comma, precision: `+,.2f`.**
