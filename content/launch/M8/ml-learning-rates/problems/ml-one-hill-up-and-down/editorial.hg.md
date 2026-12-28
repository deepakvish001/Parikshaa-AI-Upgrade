## Samasya

**Ek plan theek karo jisme rate ek baar chadhta hai aur phir shuruaat se bahut neeche girta hai, aur momentum ulta chalta hai.**

```text
Input         Output
1             10.000000000 0.950000000
40 9 4 4 10   25.000000000 0.900000000
0.95 0.85 5   40.000000000 0.850000000
0 2 4 6 8     20.500000000 0.900000000
              1.000000000 0.950000000
```

Start 10 hai, choti 40 aur end 1. Steps 2 aur 6 dono glides ke beech hain, isliye wahan har value dono siron ka mean hai.

## Samasya samjho

- Step `peak` dono glides ka hissa hai aur dono wahan ek hi value dete hain.
- Aakhri step `total - 1` hai, `total` nahi.
- End ko start rate se gina jaata hai, choti se nahi.

> **Note:** Zyada momentum aur zyada rate saath mein bahut lambe kadam banate hain. Isliye plan ek ko badhate samay doosre ko ghatata hai.

## Hal tak pahuncho

### Example 1: paanch steps ka safar

`total` 5 aur `peak` 2 lo. Dhalaan mein steps 2, 3 aur 4 hain, yaani do kadam. Ho chuka hissa 0, 0.5 aur 1 hona chahiye. Kharab program 3 se divide karke 0, 0.33 aur 0.67 paata hai, isliye kabhi pahunchta nahi. Step 3 par wo momentum bhi high sire se leta hai, low se nahi.

**Kyun ye example?** Paanch steps mein har value haath se dekhi ja sakti hai, aur dono galtiyan dikh jaati hain.

### Brute force

Har pooche gaye step ko akela lo, uska glide chuno aur formula lagao. Ye sahi hai, bas dheema hai kyunki Python ek ek step karta hai.

### Optimal

Sab steps ka ho chuka hissa ek saath nikalo, do lambaiyon `peak` aur `total - 1 - peak` mein se chun kar. Bend glide ki shuruaat par 1 aur ant par 0 hai. Dhalaan par momentum `low` se shuru hokar `high` par khatam hota hai, isliye use rate ki tarah apne do sire chahiye.

## Code likho

Input padho, `one_hill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: Sirf wo galti theek karna jo aasani se dikhti hai. Har sudhaar ke baad pehla step, choti, uske baad ka step aur aakhri step dekho.

**Schedule ko uske konon par test karo: wo wahin tootta hai.**
