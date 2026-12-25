## Samasya

**Orders ko do lohaaron me baanto, ek `k` guna dheema, taaki `w · finish time` ka jod sabse kam ho.**

```text
Input   Output
3 2     31
3 3
2 4
4 1
```

Do chhote aur mehnge orders ustad ko milte hain, aur sasta lamba order doosre anvil par jaata hai: 8 + 15 + 8.

## Samasya samjho

- Dono ek saath kaam karte hain, to unki ghadiyan alag hain.
- Jurmana finish ke minute par hai, to kram bhi maayne rakhta hai.
- Ek lohar khali reh sakta hai.

> **Note:** Do faisle hain, kram aur baant, aur pehla faisla pehle hi tay ho sakta hai.

## Hal tak pahuncho

### Example 1: do padosiyon ko palatna

Ek lohar ke paas orders A (t = 4, w = 1) aur B (t = 1, w = 3) hain, minute 0 se. A pehle: `4 + 3·5 = 19`. B pehle: `3 + 1·5 = 8`. B ka `t/w` chhota hai.

**Kyun ye example?** Isse dikhta hai ki do padosiyon ki tulna time aur jurmane dono par nirbhar hai.

### Brute force

Har baant aur har kram try karo, karib `n! · 2^n` plans, kuch orders ke baad namumkin.

### Optimal

Ek lohar ke padosi A, B palatne se kharch `t_B·w_A - t_A·w_B` (1 ya `k` guna) se badalta hai, to dono ke liye `t/w` ka badhta kram sabse achha hai. Orders isi kram me lo. `dp[x]` rakho, sabse kam jurmana jab ustad ke paas `x` minute hon. Ab tak ka total `P` ho to shagird ke paas `P - x` hai. Ustad ko dene ka kharch `w·(x+t)`, shagird ko `w·k·(P-x+t)`.

## Code likho

Input padho, `smallestFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:master-and-slow-apprentice-fin-run]]

Time complexity O(n · S), S is the sum of all t hai aur extra space O(S) hai.

Aam galti: har order usko dena jo pehle khatam kare, sirf jurmane ya sirf time se sort karna, ya 32-bit totals.

**Kram swap argument se tay karo, phir DP sirf chunne ke liye lagao.**
