## Samasya

**Power aur tariff badalte rahen, aur kisi range ke bina bhare bills jama karo.**

```text
Input     Output
3 8       32
2 5 1     47
3 2       0
2 3
1 2 2 4
3 1
4 1 2
3 2
4 1 3
4 2 2
```

Tariff 1 par 2 ghante, phir tariff 3 par 1 ghanta, running total 5 banata hai. Pehli visit feeders 1 aur 2 ka leti hai, phir tariff 3 par do aur ghante total ko 11 kar dete hain.

## Samasya samjho

- Tariff aur ghante global hain. Power aur payment range par hote hain.
- Bill sirf ghante beetne par badhta hai, us waqt ki values par.
- Jama kiya hua bill zero se dobara shuru hota hai.

> **Note:** Beette ghante har feeder ko chhute hain, to unhe ek global number me rakhna hi hoga.

## Hal tak pahuncho

### Example 1: ek feeder aur do tariffs

Ek feeder 3 kW leta hai. Tariff 1 par 2 ghante se `paid = 2`. Tariff 5 par 1 ghanta `paid = 7` banata hai. Base 0 ho to bill `3 · 7 = 21` hai. Ab power 1 karo: base `0 + (3 - 1) · 7 = 14` hota hai, aur bill ab bhi `14 + 1 · 7 = 21` hai.

**Kyun ye example?** Isse dikhta hai ki rate badalne par beeta hua hissa base me chala jaata hai.

### Brute force

Har ghanta har feeder me jodo. 30000 feeders aur 30000 events me ye karib 900 million steps hai.

### Optimal

Maano `paid` ab tak ke tariff · ghante ka jod hai. Bill ko `base + power · paid` likho. Nayi power `v` base me `(power - v) · paid` jodti hai. Collect karna base ko `-power · paid` kar deta hai. Dono (base, power) ke jode par ek chhota linear rule hain, aur aise do rules jud kar ek ho jaate hain. To base aur power ke sum aur ek lazy rule wala segment tree kaafi hai, aur events 2 aur 3 O(1) hain.

## Code likho

Input padho, `dueBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:feeder-bills-with-changing-tar-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: tag me sirf "v set karo" rakhna aur push karte waqt `paid` padhna. Tab tak ghadi aage badh chuki hoti hai.

**Jo sab ke saath hota hai use ek global ghadi me daalo, aur ghadi ki value tag ke andar rakho.**
