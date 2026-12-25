## Samasya

**Har sawaal par sorted page ka wo number batao jo ek baar likha hai, jabki baaki sab do baar hain.**

```text
Input                   Output
2                       8
9 3 3 5 5 8 9 9 12 12   4
3 4 7 7                 8
3
1 2 1
```

Din 1 `3 3 5 5 8 9 9 12 12` hai, jahan sirf 8 akela hai. Din 2 `4 7 7` hai, jahan 4 akela hai.

## Samasya samjho

- Page sorted hai, to ek number ki dono copies saath saath hoti hain.
- Uska size hamesha odd hota hai.
- Ek hi page kai baar poocha ja sakta hai.

> **Note:** Page pehle se memory me hai, to har sawaal par sirf search ka time lagta hai.

## Hal tak pahuncho

### Example 1: saat tokens ka ek page

`2 2 3 3 7 9 9` lo. Index 0 se shuru hote hain. Middle 3 hai, even banakar 2. Index 2 aur 3 dono par 3 hai, to single unke daayin taraf hai: lo ban gaya 4. Ab middle 5 hai, even banakar 4. Index 4 par 7 aur index 5 par 9 hai, to hi ban gaya 4. Jawab 7 hai.

**Kyun ye example?** Isme ek step daayin taraf jaata hai aur ek step middle ko bachaye rakhta hai.

### Brute force

Har sawaal par poora page padho aur numbers gino. 80000 numbers ka page 40000 baar poocha jaaye to arabon steps lagte hain.

### Optimal

Single se pehle har jodi (even, odd) indexes par hoti hai. Single ke baad har jodi ek khisak jaati hai aur odd index se shuru hoti hai. Isliye even middle par agar agla element barabar hai to single aur daayin taraf hai. Warna wo middle par ya baayin taraf hai. Har step range aadhi karta hai, to ek sawaal O(log k) leta hai.

## Code likho

Input padho, `lonelyToken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-token-without-par-run]]

Time complexity O(q log k) hai aur extra space O(1) hai.

Aam galti: middle ko even banaye bina uske daayin padosi se milana.

**Ek extra element ke baad saari jodiyon ki parity palat jaati hai.**
