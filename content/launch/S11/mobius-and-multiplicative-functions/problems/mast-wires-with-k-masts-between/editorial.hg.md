## Samasya

**n by m grid ke masts ke beech wo wires gino jinke strictly andar theek k masts hain.**

```text
Input   Output
2       8
3 3 1   131
4 5 0
```

3 by 3 field me wire ek mast se tabhi guzarta hai jab step ka gcd 2 ho. Ye 3 rows, 3 columns aur 2 diagonals hain.

## Samasya samjho

- Step (dx, dy) ke andar gcd(dx, dy) - 1 masts hote hain.
- Wire ki koi direction nahi.
- Ginti badi hai, to modulo 1000000007 lo.

> **Note:** 500 tak fields hain.

## Hal tak pahuncho

### Example 1: ek step length

5 by 3 field me k = 1, to g = 2: length 2 ke vertical wires 5, horizontal 3 · 3 = 9. Tirche steps (2, 2) aur (4, 2) ka gcd 2 hai: ye 3 aur 1 jagah fit hote hain, dono slopes me, to 8. Total 22.

**Kyun ye example?** Isse axis wala hissa aur double hone wala tircha hissa dikhta hai.

### Brute force

Masts ke saare pairs test karo, sabse bade field par lagbhag 10^24 operations.

### Optimal

g = k + 1 lo. Seedhe wires n(m - g) + m(n - g) hain. Tirche ke liye dx = ga, dy = gb, gcd(a, b) = 1, aur do slopes ke liye double. gcd test ki jagah mu(d) ka sum lo. a par (n - gda) ka sum xn - gd x(x+1)/2 hai, x = (n-1)/g/d. Aise do sums guna karo: d ki power 0, 1, 2 wale teen terms, to teen prefix sums poore blocks sambhalte hain.

## Code likho

Input padho, `countWires` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mast-wires-with-k-masts-betwee-run]]

Time complexity O(V + q · (√n + √m)) hai aur extra space O(V) hai.

Aam galti: Block wahan kaatna jahan sirf ek quotient badle, ya chaar bade numbers ka product overflow hone dena.

**Quotients constant, d me polynomial: har power ka ek prefix sum rakho.**
