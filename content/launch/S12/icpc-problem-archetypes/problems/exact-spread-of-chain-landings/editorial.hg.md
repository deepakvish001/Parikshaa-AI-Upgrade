## Samasya

**Arithmetic sequence ke n remainders ka variance exact fraction me nikalo.**

```text
Input       Output
1           1489 100
10 13 8 5
```

Das daanton ka jod 59 aur squares ka jod 497 hai, jisse bina rounding ke 1489 / 100 milta hai.

## Samasya samjho

- Variance `(n * S2 - S1^2) / n^2` ke barabar hai.
- `S1` aur `S2` remainders aur unke squares ke sums hain.
- Aakhri numerator `10^36` se neeche rehta hai, to 128 bits kaafi hain.

> **Note:** Remainders idhar udhar koodte hain, par unki floor values ki geometry saadhi hai.

## Hal tak pahuncho

### Example 1: ek chhota run

`n = 4`, `m = 5`, `a = 2`, `b = 0` lo. Daant 0, 2, 4, 1 hain. To S1 = 7, S2 = 21 aur variance (84 - 49) / 16 = 35/16. Floor values 0, 0, 0, 1 hain.

**Kyun ye example?** Isse dikhta hai ki sirf ek floor value zero se alag hai, aur sums ko bas yahi chahiye.

### Brute force

Har event par jao aur daant aur uska square jodo. `n = 10^9` aur 1000 runs par ye 10^12 steps hain.

### Optimal

`x = a*i + b - m*v` likho jahan `v = floor((a*i+b)/m)`, to `S1` aur `S2` ko `v`, `i*v` aur `v*v` ke sums chahiye. Jab `a` ya `b` divisor se kam nahi, to power-sum formulas se poore hisse bahar lo. Warna lattice points doosre axis se gino: sawaal divisor `a` aur sabse badi `v` jitni length wala ban jata hai. Ye jodiyan Euclidean algorithm ki tarah chhoti hoti hain. `S2` ke bade products unsigned 128-bit me wrap ho sakte hain, par exact result fit hota hai, to sahi nikalta hai.

## Code likho

Input padho, `wearSpread` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exact-spread-of-chain-landings-run]]

Time complexity O(log m) for each run hai aur extra space O(log m) hai.

Aam galti: variance floating point me nikalna, jahan `10^35` ke paas ke do numbers cancel hote hain.

**Line ki floor values ke sums do axes ki Euclid jaisi adla badli se milte hain.**
