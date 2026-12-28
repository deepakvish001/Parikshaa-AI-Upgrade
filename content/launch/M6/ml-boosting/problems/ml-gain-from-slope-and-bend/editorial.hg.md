## Samasya

**Wo cut dhoondho jo leaves ki kul cost sabse zyada ghataaye, ya batao ki koi cut is laayak nahi.**

```text
Input         Output
2             15.833333 0 2.500000 2.333333 -2.333333
4 2 1 0.5 1   0.000000 -1 0.000000 -0.333333 -0.333333
-4 -3 2 5
1 1 1 1
1 7
2 7
3 1
4 7
2 1 1 3 0.5
2 -1
1 1
10
20
```

Sums -7 aur 7 ke saath har taraf 49/6 ki bachat hai, aur bina kati leaf kuch nahi bachati kyunki slopes ek doosre ko kaat dete hain. Ek aur leaf 0.5 ki hai, isliye 98/6 - 0.5 = 15.833333.

## Samasya samjho

- `lam` har leaf number ko 0 ki taraf kheenchta hai; bina kati leaf mein bhi.
- `gamma` cut ke baad ek baar aur diya jaata hai: ek ki jagah do leaves.
- `min_h` bends ka sum dekhta hai, loans ki ginti nahi.

> **Note:** Squared loss mein har bend 1 hai, aur bends ka sum bas rows ki ginti hai.

## Hal tak pahuncho

### Example 1: ek line mein chaar loans

Slopes 3, 1, -2, -2, bends 1, lambda 0, gamma 1. Ek loan ke baad: (9 + 3) ka aadha - 1 = 5. Do ke baad: (8 + 8) ka aadha - 1 = 7. Teen ke baad: (4/3 + 4) ka aadha - 1 = 1.67. Do ke baad wala cut jeetta hai.

**Kyun ye example?** Gain pehle badhta hai aur phir girta hai, isliye jaldi rukne par ye chhoot jaata.

### Brute force

100,000 tak cuts mein har ek ke liye saare loans dobara jodo: 5,000 loans aur 20 features par 500 million steps.

### Optimal

Cost ek parabola hai, sabse kam `w = -G / (H + lam)` par, jahan wo `gamma - G^2 / (2 (H + lam))` hai. To sirf G aur H chahiye. Har column sort karo, g aur h ke running sums lo, aur right wali taraf total se nikaalo. Jo jagah allowed nahi wahan minus infinity rakho, phir feature dar feature wo pehli jagah lo jo sabse bade gain ke `1e-9` ke andar ho.

## Code likho

Input padho, `best_cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d n log n) hai aur extra space O(n d) hai.

Aam galti: `gamma` do baar ghatana. Purani leaf ka daam ab nahi dena padta, isliye naya sirf ek hai.

**Chhota parabola ek baar kagaz par hal karo, phir har cut bas chaar sums hai.**
