## Samasya

**Diye gaye storm force par range ke andar saath wale dead sections ke groups gino.**

```text
Input         Output
6 3           2
5 2 6 3 1 7   1
1 6 4         0
2 5 7
3 3 6
```

w = 4 par dead sections 2, 4 aur 5 hain, to do groups. w = 7 par 2 se 5, ek group. w = 6 par section 3 zinda hai.

## Samasya samjho

- Dead matlab `a_i < w`.
- Range ke kinare se kata stretch bhi gina jaata hai.
- Sawaal ek doosre par asar nahi karte.

> **Note:** Stretch ko uske pehle section se ginne par groups wala sawaal akeli positions wala ban jaata hai.

## Hal tak pahuncho

### Example 1: do oonche sections ke beech ek dip

Strengths 6, 2, 8 lo. Section 2, w 3 se 6 tak stretch shuru karta hai. w = 7 par section 1 bhi dead hai, to section 2 ab shuru nahi karta. Section 2 se shuru range me w = 7 par bhi ek stretch hai, jo left edge se gina jaata hai.

**Kyun ye example?** Isse w ke interval ke dono sire aur l wala special case dikhta hai.

### Brute force

Har sawaal par range chalo: 900 million steps tak.

### Optimal

l..r me stretch l par shuru hota hai agar a_l < w, aur i > l par agar a_i < w aur a_{i-1} >= w. Doosra sirf tab mumkin hai jab a_{i-1} > a_i, aur tab theek w in (a_i, a_{i-1}] ke liye. Sawaalon ko w se sort karo. w a_i paar kare to position on, a_{i-1} paar kare to off. Fenwick tree l+1..r ki on positions ginta hai.

## Code likho

Input padho, `deadStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dead-stretches-after-the-storm-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: l+1 ki jagah l se jodna aur edge term bhi jodna, jisse ek stretch do baar gina jaata hai.

**Block ko uske pehle element se gino.**
