## Samasya

**Har bottle ke diye gaye ml ek tray mein daalne ke baad har powder ke gram nikaalo.**

```text
Input               Output
1                   8.000000 7.000000
2 3
1.000 0.000 2.000
0.500 3.000 1.000
4.00 1.00 2.00
```

Teen bottles (4, 2), (0, 3) aur (4, 2) laati hain. Inka jod (8, 7) hai, har powder ke liye ek number.

## Samasya samjho

- Ek column ek bottle hai, aur `amounts` mein har column ke liye ek number hai.
- Jawab mein `p` numbers hain, har row ke liye ek, bottles chahe jitni hon.
- 0 ml wali bottle kuch nahi badalti.

> **Note:** Inhi numbers ko rows se bhi padh sakte ho: har jawab ek row aur `amounts` ka dot product hai. Dono tarah se result wahi aata hai, par columns batate hain ki result kis cheez se bana hai.

## Hal tak pahuncho

### Example 1: do bottles aur do powders

Bottle 1 (2, 1) hai aur bottle 2 (0, 5). 3 ml aur 2 ml daalo. Bottle 1 se (6, 3) aata hai. Bottle 2 se (0, 10) aata hai. Tray mein (6, 13) hai.

**Kyun ye example?** Doosra powder dono bottles se aata hai, isliye columns ka judna saaf dikhta hai.

### Brute force

Do loops, ek bottles par aur ek powders par. Ye sahi hai, par slow Python mein `p` guna `n` chhote steps karta hai.

### Optimal

Ek bottle ka hissa uska column hai, ek number se guna kiya hua. In sab hisson ka jod hi `inks @ amounts` ki definition hai. Sign `@` ko chahiye ki columns ki ginti list ki length ke barabar ho, aur wo har row ke liye ek number deta hai.

## Code likho

Input padho, `ink_tray` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p n) hai aur extra space O(p) hai.

Aam galti: `inks * amounts` likhkar galat axis par jodna. Usse har bottle ka total milta hai. Square table par shape sahi lagti hai, isliye galti chhup jaati hai.

**Matrix times vector har column ko uski apni maatra se mix mein daalta hai.**
