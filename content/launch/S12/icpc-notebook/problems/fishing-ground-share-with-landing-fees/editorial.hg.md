## Samasya

**Samundar ka wo area batao jiska sabse sasta harbour hamara hai.**

```text
Input     Output
6 2 3     8.000000000
1 1 0 1
3 1 0 1
5 1 0 0
```

Fees na hon to har point sabse paas wale harbour par jaata hai. x = 1 aur 3 wale hamare harbours, x = 5 wale rival ko theek x 4 se kam par haraate hain, to area 4 guna 2 hai.

## Samasya samjho

- Cost squared distance plus fee hai, seedhi distance nahi.
- Alag harbours ke regions kabhi overlap nahi karte, to areas jod sakte ho.
- Badi fee kisi harbour ko bilkul paani na de, apne aas-paas ka bhi nahi.

> **Note:** Square hi borders ko seedha rakhta hai.

## Hal tak pahuncho

### Example 1: fee se khiska ek border

12 chauda aur 1 ooncha samundar lo, hamara harbour x = 0 par aur rival x = 10 par fee 20 ke saath. x wala point humein tab chunta hai jab x ka square, (x - 10) ke square plus 20 se zyada na ho. Isse 20x, 120 tak milta hai, to x 6 tak aur area 6 hai.

**Kyun ye example?** Isse dikhta hai ki fee border ko bina tircha kiye khiskati hai.

### Brute force

Bahut points sample karne se sirf andaza milta hai. Do border lines ke har crossing ko saari lines se check karna exact hai, par 300 harbours par bahut slow.

### Optimal

Point p ko j se i tab pasand hai jab `|p - i|^2 + f_i ≤ |p - j|^2 + f_j` ho. Dono taraf `|p|^2` hai, jo cancel hokar `2(j - i)·p ≤ |j|^2 + f_j - |i|^2 - f_i` chhodta hai. To harbour i ka region n - 1 half-planes se kata rectangle hai. Use convex polygon rakho, ek-ek line se clip karo, aur shoelace formula se area lo. Har apne harbour ke liye karo aur jodo.

## Code likho

Input padho, `coopArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fishing-ground-share-with-land-run]]

Time complexity O(n^2 · k), k is the number of corners of a region hai aur extra space O(n) hai.

Aam galti: apne harbour ke region ko sirf rival harbours se kaatna. Tab do apne harbours ke beech ka paani do baar ginta hai.

**Squared distance me weight jodne par bhi borders seedhe rehte hain.**
