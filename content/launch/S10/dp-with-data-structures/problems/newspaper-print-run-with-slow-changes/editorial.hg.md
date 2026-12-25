## Samasya

**Har din ka print run chuno jo dheere badle aur total nuksaan sabse chhota ho.**

```text
Input    Output
4 2 3    20
4 5 1
10 5 1
9 2 2
1 1 4
```

Run 8, 10, 7, 4 hai. Din 2 ki demand poori karne ke liye pehle se zyada chhaapa jaata hai, phir din me 3 ghatta hai, aur nuksaan 20 hai.

## Samasya samjho

- Limit sirf padosi dinon ke beech hai; pehla din free hai.
- Kam aur extra copies ki prices bahut alag ho sakti hain.
- Nuksaan 32 bits se bada ho sakta hai.

> **Note:** Aaj ki demand ke peeche chalna aasaan lagta hai, par aage ka bada din aaj ki choice ko kharab kar sakta hai.

## Hal tak pahuncho

### Example 1: jam hui machine

Demands 1, 1, 9 lo, `up = down = 0` aur dono price 1. Saare dinon par ek hi run `h` lagta hai. `h = 1` par nuksaan 8 hai. `h = 2` par 1 + 1 + 7 = 9. To beech wali value 1 jeetti hai.

**Kyun ye example?** Movement na ho to jawab demands ka weighted middle hai, jo heaps bhi nikaalte hain.

### Brute force

Saare print runs ki table me har din million entries hain, 40000 dinon ke liye bahut slow.

### Optimal

`f(h)` aaj `h` copies ke saath best nuksaan hai. Ye convex shuru hota hai aur convex rehta hai: window minimum convexity bachata hai, aur V shape jodna bhi. Jahan slope badalta hai wo points, badlaav ke saath, girne wali side ke liye max-heap me aur badhne wali side ke liye min-heap me rakho. Naya din kal ki value ek window me leta hai, to girne wali side `down` se left aur badhne wali `up` se right jaati hai; har heap ka ek shift number ye kar deta hai. Phir `a` ke right me `e` jodo: `a` ko left heap me daalo aur `e` weight uske top se right heap me bhejo, doori nuksaan me jodo. `s` ke liye ulta step karo.

## Code likho

Input padho, `smallestLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:newspaper-print-run-with-slow-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: naya weight bada ho tab bhi sirf ek breakpoint hilana.

**Convex DP bas un jagahon ki list hai jahan uska slope badalta hai.**
