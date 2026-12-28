## Samasya

**Points ki do bheed ke beech sabse chaudi khaali seedhi gali dhoondho, aur uske kinaaron ke points gino.**

```text
Input   Output
1       3.000000000 -1.000000000 0.000000000 -1.500000000 3
3 3
0 0
0 4
-1 2
3 1
5 5
6 0
```

Sabse paas ke do stall 3.16 door hain, par x = 0 wali side sirf 3 deti hai, aur wahi asli width hai.

## Samasya samjho

- Width dono kinaaron ke beech ki doori hai, beech ki line se ek kinaare tak ki nahi.
- Do bheed jo sirf chhoo rahi hon, unke beech gali nahi hoti.
- Side ke do konon ke beech khade stall bhi kinaare ko chhoote hain.

> **Note:** Jo stall chhoote hain wahi is rule ke support vectors hain. Kisi aur stall ko thoda hilao to gali wahi rehti hai.

## Hal tak pahuncho

### Example 1: tirchhi side ke saamne ek kona

Chai stalls (0, 2) aur (2, 0), khilone stall (3, 3). Side $x + y = 2$ hai, aur khilone stall ka $x + y = 6$ hai. Gap 4 hai, $\sqrt{2}$ ke hisaab se, isliye width 2.828 hai aur $c$ $-2.828$ hai, $a = b = -0.707$ ke saath.

**Kyun ye example?** Sabse paas ka chai stall 3.162 door hai, isliye akele points yahan galat width dete hain.

### Brute force

Pairs ke beech ki saari dishayein dekho aur har baar saare stalls project karo. 200 stalls par bhi lagbhag 6 million projections lagte hain.

### Optimal

Sort karo aur poore-number cross products se dono hulls banao. Ek ke har kone aur doosre ki har side ke liye foot point ko side par kaato aur doori lo; dono taraf se karo. Sabse chhota jod poore numbers mein disha deta hai: do konon ka farq, ya 90 degree ghumayi hui side. Saare stalls uspar project karo. Agar sabse chhoti chai value sabse badi khilone value se upar nahi hai, to gali nahi hai. Barabar projections exact gine jaate hain.

## Code likho

Input padho, `widest_lane` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + h₁ · h₂) hai aur extra space O(n + h₁ · h₂) hai.

Aam galti: Decimal doori se ginna. Rounding tirchhe kinaare ke kuch stalls chhod deti hai; poore-number projections nahi.

**Sabse chaudi street sabse chhote pul ke aar paar khadi hoti hai.**
