## Samasya

**Do lambe decimal numbers ko exact guna karo aur nateeje ko paise par kaato.**

```text
Input   Output
12.5    50.75
4.06
```

Points hatane par numbers 125 aur 406 hain, dono me milakar teen decimals. Product 50750 ka matlab 50.750 hai.

## Samasya samjho

- Number me point na ho to uske 0 decimals hain.
- Kaatne ka matlab teesra aur aage ke decimals seedha hata dena.
- Jawab me hamesha do decimals dikhte hain, `0.00` me bhi.

> **Note:** Machine ke decimals kuch hi digits rakhte hain, to yahan exact nahi hote.

## Hal tak pahuncho

### Example 1: rounding nahi, kaatna

Weight 1.25 aur rate 3.3 lo. Poore numbers me 125 × 33 = 4125, 3 decimals ke saath, yaani 4.125. Kaatne par 4.12, jabki rounding 4.13 deti.

**Kyun ye example?** Teesra decimal 5 hai, to kaatne aur round karne ke bill alag aate hain.

### Brute force

Zyada precision wali exact decimal library lo aur nateeja kaato. Sahi hai, par interviewer aam taur par multiplication khud karne ko kehta hai.

### Optimal

Dono inputs ke decimals gin lo aur points hata do. Position i wala digit guna position j wala digit, length `len(a) + len(b)` ke array ki place `i + j + 1` me jaata hai. Saare products jodo, phir daayein se carry karo. Aakhir me end se `decimals - 2` digits hatao, ya do se kam decimals hon to zeros jodo, aur aage ke extra zeros nikalo.

## Code likho

Input padho, `billAmount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeweller-bill-cut-at-paise-run]]

Time complexity O(L²) hai aur extra space O(L) hai.

Aam galti: chhote product me zeros kho dena, jisse `0.05` ki jagah `.5` ya `5.00` chhapta hai.

**Poore numbers ki tarah guna karo, point aakhir me lagao.**
