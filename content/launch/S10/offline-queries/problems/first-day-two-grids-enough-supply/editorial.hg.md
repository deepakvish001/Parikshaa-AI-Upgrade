## Samasya

**Wo pehla din batao jab do grids milkar need de sakein.**

```text
Input    Output
3 2 2    2
5 1 4    -1
1 2
2 3
1 1 10
1 3 11
```

Substation 1 akela 5 deta hai. Din 1 ke baad uske grid me 6 aur din 2 ke baad 10. To need 10 din 2 par poori hoti hai, aur 11 kabhi nahi.

## Samasya samjho

- Din 0 kisi line se pehle hai.
- Common grid ek baar gina jaata hai.
- Lines sirf judti hain.

> **Note:** Joint supply kabhi girta nahi: merge sirf do grids me aur substations laata hai.

## Hal tak pahuncho

### Example 1: do chhote grids

Supplies 2, 3, 4, 5 aur lines 1-2, phir 3-4, phir 2-3 lo. a = 1, b = 3 ka joint supply din 0 par 6, din 1 par 9, din 2 par 14 aur din 3 par bhi 14 hai, jab dono grids milte hain. Need 10 pehli baar din 2 par, aur 15 kabhi nahi.

**Kyun ye example?** Isse dikhta hai ki grids milne par value barabar reh sakti hai, par girti nahi.

### Brute force

Har sawaal ke liye din-din grids dobara banao: lagbhag 400 million steps.

### Optimal

Value sirf badhti hai, to har sawaal ke din par binary search ho sakta hai. Saari searches ek saath karo. Ek round me sawaalon ko beech wale din se group karo, phir naye DSU se lines ek baar chalao jo har grid ka total rakhta hai. Replay kisi group tak pahunche to un sawaalon ko check karke low ya high khiskao. Lagbhag 15 rounds me sab khatam.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-day-two-grids-enough-sup-run]]

Time complexity O((n + m + q) log m · α) hai aur extra space O(n + m + q) hai.

Aam galti: a aur b ka root same hone par total do baar jodna.

**Jab binary search ko replay chahiye, to replay sab sawaalon me baant do.**
