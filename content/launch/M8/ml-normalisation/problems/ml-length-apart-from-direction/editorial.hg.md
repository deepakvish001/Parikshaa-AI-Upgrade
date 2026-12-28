## Samasya

**Aisi dense layer chalao jiske weights lambai aur disha mein store hain, aur weights ka slope dono mein baanto.**

```text
Input   Output
1       22.0000000
1 1 2   4.4000000
10      -1.2800000 0.9600000
3 4
1 2
2
```

Weight (0.6, 0.8) ki disha mein 10 lamba hai. Slope (2, 4) mein se 4.4 us disha mein hai aur `g` ko jaata hai; baaki, (-0.64, 0.48), 2 guna hokar `v` ko jaata hai.

## Samasya samjho

- Har unit ki apni lambai hai: `K` lambaiyan, na ek aur na `D`.
- `v` ko das guna lamba karne se `Y` wahi rehta hai aur uska slope das guna chhota ho jaata hai.
- `g` 0 ho to `v` ka slope 0 hai, par `g` ka slope nahi.

> **Note:** Har step `v` se right angle par hota hai, isliye seedhe steps `v` ko sirf lamba kar sakte hain, chhota kabhi nahi.

## Hal tak pahuncho

### Example 1: ek unit, do inputs

v = (0, 2), g = 6 aur r = (5, 7) lo. Unit row (0, 1) hai, isliye w = (0, 6). `g` ka slope 7 hai. Wo hissa hatakar (5, 0) bachta hai, aur 6 / 2 guna karke `v` ka slope (15, 0) hai. v ke saath uska dot product 0 hai.

**Kyun ye example?** `v` ek axis par ho to r ke dono hisse bina kisi jod ke padhe ja sakte hain.

### Brute force

Nikalo ki `D` weights mein se har ek `D` store kiye numbers mein se har ek ke saath kitna hilta hai, aur jodo. Sahi hai, par us cheez ke liye `K * D * D` steps lagte hain jo har row mein ek dot product hai.

### Optimal

`v` ki har row ko uski apni lambai se divide karo, axis bacha kar. Tab `W` yaani `g` guna ye unit rows. `r = dY.T @ X` ke baad har row ka ek dot product `g` ke slopes deta hai. `r` mein se unit row ka utna hissa ghatao aur baaki ko `g / length` se guna karo.

## Code likho

Input padho, `two_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N K D) hai aur extra space O(N K + K D) hai.

Aam galti: Poora `r` `v` ko de dena. Ghar ke test mein loss phir bhi gir sakta hai, par tab `v` apni hi disha mein bhi chalta hai, jisse output mein kuch nahi badalta.

**Slope ko baanto: `v` ki disha wala hissa lambai ka, uske aar-paar wala hissa disha ka.**
