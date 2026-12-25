## Samasya

**Cap wali battery ke saath stations ki range par walks ka jawab do, jab station values badalti rehti hain.**

```text
Input       Output
4 4 10      -4
3 -6 5 -9   1
2 1 4 5     5
1 4 -6
2 1 4 5
2 2 3 6
```

Pehli walk me station 4 se pehle charge 7 hai, aur wo 9 leta hai, to robot wahin rukta hai.

## Samasya samjho

- Cap har station par lagta hai, sirf ant me nahi.
- Charge 0 chalta hai, 0 se kam nahi.
- Jawab me wahi station chahiye jahan robot rukta hai.

> **Note:** Zyada starting charge kabhi bura nahi hota, isliye har block ka ek sabse chhota safe start hota hai.

## Hal tak pahuncho

### Example 1: do stations jodna

`C = 10`, stations +8 aur −5 lo. `x` se pehla `min(x + 8, 10)` deta hai, phir doosra `min(x + 3, 5)`. To block ka total 3 aur cap 5 hai, aur 0 ya zyada har start bach jaata hai.

**Kyun ye example?** Cap 5 battery size nahi hai. Ye do stations ke kram se aata hai.

### Brute force

Station-station chalo: 2.5 billion steps tak.

### Optimal

Block teen numbers se banta hai: kam se kam `need` start chahiye, phir `x` banta hai `min(x + total, cap)`. Do blocks L aur R ke liye: `total = sL + sR`, `cap = min(capL + sR, capR)`. Safe tabhi hai jab `capL ≥ needR`, aur tab `need = max(needL, needR - sL)`. Ise segment tree me rakho. Walk ke liye `[l, r]` ke blocks left se right lagao. Jis pehle block me `x < need` ho, usme neeche utro: left child jhel sake to use lagakar right jao, warna left. Leaf hi jawab hai.

## Code likho

Input padho, `walkStations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:battery-walk-past-stations-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: values jodkar cap sirf ek baar lagana, ya blocks galat kram me jodna. Ye rules commute nahi karte.

**Agar do steps jud kar usi shape ka step banein, to segment tree use rakh sakta hai.**
