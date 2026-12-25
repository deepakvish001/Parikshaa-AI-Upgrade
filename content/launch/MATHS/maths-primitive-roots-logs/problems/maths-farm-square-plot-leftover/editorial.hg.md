## Samasya

**x² - D·y² = s ka k-th solution prime ke modulo me dhoondho, jahan s, 1 ya -1 hai.**

```text
Input     Output
1         18 5
13 -1 1
```

D = 13 ke liye -1 value wala sabse chhota pair x = 18 aur y = 5 hai.

## Samasya samjho

- `s = 1` aur `s = -1` usi sabse chhote solution ki alag powers maangte hain.
- `D` perfect square ho to positive numbers wala koi solution nahi.
- Sirf remainder print hote hain, isliye bade numbers nahi chahiye.

> **Note:** s = -1 ke liye D ki bahut si values ka koi solution hi nahi hota.

## Hal tak pahuncho

### Example 1: length ek wala odd period

D = 10 lo, to a0 = 3. Agla term 6 hai, jo length 1 ka period khatam karta hai, aur unit (3, 1) hai jahan 9 - 10 = -1. s = 1 ke liye iska square lo: (19, 6), aur 361 - 360 = 1. s = -1 aur k = 2 ke liye cube lo: (117, 37).

**Kyun ye example?** Odd period dikhata hai ki dono sign powers me baari baari aate hain.

### Brute force

y ko ek ek karke try karo. Sabse chhote y me saikdon ank ho sakte hain aur k 10^18 tak hai, to dono kaam namumkin hain.

### Optimal

D ke square root ka continued fraction periodic hai aur har period term 2·a0 par khatam hota hai. Usse theek pehle wala convergent sabse chhota unit u = x1 + y1√D hai, jiska norm period r ke liye (-1)^r hai. Norm 1 ya -1 wala har positive solution u ki power hai, aur u^e ka norm (-1)^(re) hai. To r even ho to har power ka norm 1 hai aur -1 kabhi nahi aata. r odd ho to odd powers -1 aur even powers 1 deti hain. Period lagbhag D ke square root jitna lamba hai, uske terms ke liye chhote numbers kaafi hain, aur convergent aur power prime ke modulo me rakhte hain.

## Code likho

Input padho, `farmPlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-farm-square-plot-leftove-run]]

Time complexity O(period + log k) a case hai aur extra space O(1) hai.

Aam galti: period odd hone par bhi s = 1 ke liye k-th power lena.

**Ek unit, uski powers aur period ka odd ya even hona dono equations suljha dete hain.**
