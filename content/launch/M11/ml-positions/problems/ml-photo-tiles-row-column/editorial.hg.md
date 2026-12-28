## Samasya

**Ek line mein rakhi kai photos par attention chalao, jahan har tile apni row aur column se ghumi ho.**

```text
Input               Output
1                   4.000000
1 1 4 1 100         4.694441
1 2                 5.264179
0 0 0 0 0 0 0 0 0
1 0 1 0 1 0 1 0 3
1 0 1 0 1 0 1 0 9
```

Saari tiles ka content ek jaisa hai, isliye sirf jagah ka farq hai. Tile ka score khud se 1 aur ek column door wali padosi se 0.770 hai; class token ki zero key ka score 0 hai.

## Samasya samjho

- `T` saari photos ke `1 + R · C` ka jod hai.
- Har photo mein tile ki row aur column phir 0 se shuru hote hain.
- Allowed pairs har photo ka ek square block banate hain, class token ke saath.

> **Note:** Tiles ki ek lambi ginti kahti ki row ki aakhri tile aur agli row ki pehli tile padosi hain. Do half sach batate hain: column se door, row se paas.

## Hal tak pahuncho

### Example 1: 2 rows aur 3 columns wali photo

Iske tokens class token aur tiles 0 se 5 hain. Tile 4 ki row 4 // 3 = 1 aur column 4 % 3 = 1 hai. Class token ko bhi gin lete to yahi tile number 5 hoti aur column 2 mein chali jaati.

**Kyun ye example?** Isme wo do galtiyan dikhti hain jo square photo ya class token ke bina chhup jaati.

### Brute force

Photo by photo aur pair by pair seedhe loops chalao. Lagbhag 1,000 tiles wali photo mein tokens ke das lakh pairs hain, upar se channels aur heads.

### Optimal

`T` lambai ke teen arrays banao: photo, row aur column. Row aur column ko `d/4` speeds se guna karo aur jod kar `(T, d/2)` ki angles table banao. Isse even aur odd channels ek saath ghumao. Alag photos ke beech ke scores minus infinity karo, phir safe softmax lo.

## Code likho

Input padho, `album_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H T^2 d) hai aur extra space O(H T^2) hai.

Aam galti: `C` ki jagah `R` se divide karna. Square photos par har number sahi aata hai, isliye galti baad mein dikhti hai.

**Pehle likh lo ki har token kahan hai; angles aur mask usi se nikal aate hain.**
