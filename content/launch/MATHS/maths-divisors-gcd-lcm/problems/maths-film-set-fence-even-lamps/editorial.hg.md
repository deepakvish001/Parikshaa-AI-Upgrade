## Samasya

**Polygon fence ke un grid points ko gino jinka x + y even hai.**

```text
Input   Output
4       9
0 0
6 0
3 3
0 3
```

Chaar sides 3, 3, 2 aur 1 lamps jodti hain, to 9.

## Samasya samjho

- Lamp sirf integer coordinates aur even sum wale point par lagta hai.
- Corner do sides ka hai par lamp ek hi lagta hai.
- Ek side arbon units lambi ho sakti hai.

> **Note:** `dx` aur `dy` differences wala segment har `(dx/g, dy/g)` par ek grid point se guzarta hai, `g = gcd(|dx|, |dy|)`. Isse chhota step integer par nahi girta, kyunki `dx/g` aur `dy/g` ka koi common factor nahi.

## Hal tak pahuncho

### Example 1: (1, 0) se (5, 2) wali ek side

dx = 4, dy = 2, g = 2, step (2, 1). Door wala sira chhodkar points (1, 0) aur (3, 1) hain. Sum 1 aur 4, to ek lamp. Yahan u + v = 3 odd hai, to parity palat-ti hai.

**Kyun ye example?** Do me se ek hi point even hai, aur start hi odd wala hai.

### Brute force

Har side ke paas ka har grid point check karo. 10^9 lambi side par ye namumkin hai.

### Optimal

Har side ko `k = 0 .. g − 1` wale points do: tab har boundary point ek hi side ka hota hai. Har step par x + y, `u + v` se badhta hai, `(u, v)` chhota step hai. `u + v` even ho to saare g points ki parity start jaisi: g lamps ya zero. Odd ho to parity badalti rehti hai: start even ho to `(g+1)/2`, warna `g/2`. Total 32 bit se bada ho sakta hai, to 64-bit sum rakho.

## Code likho

Input padho, `evenLamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-film-set-fence-even-lamp-run]]

Time complexity O(n log C), C is the largest coordinate hai aur extra space O(n) hai.

Aam galti: saare grid points ka aadha le lena. Tirchi side par poori lambai ek hi parity reh sakti hai.

**gcd steps ki ginti deta hai, aur chhota step parity batata hai.**
