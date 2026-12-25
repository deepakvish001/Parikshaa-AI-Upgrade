## Samasya

**Darwaze ke sabse paas wala pehla bed aur utne paas wale beds ki ginti nikaalo.**

```text
Input   Output
5 0 0   2 2
4 5
3 4
-5 0
5 5
1 -5
```

Darwaza (0, 0) par hai, to squared distances 41, 25, 25, 50 aur 26 hain. 25 sabse chhoti hai aur beds 2 aur 3 ki hai.

## Samasya samjho

- `dx` hai `x_i - px` aur `dy` hai `y_i - py`; square karne par sign gayab ho jaata hai.
- Ek hi point ke beds alag alag beds hain aur har ek gina jaata hai.
- Jawab ek bed number aur ek count hai, doori nahi.

> **Note:** Bade number ka square root sirf lagbhag store hota hai, isliye do alag dooriyan barabar dikh sakti hain.

## Hal tak pahuncho

### Example 1: teen beds, ek tie

Darwaza (1, 1), beds (4, 1), (1, 5) aur (3, 3). Squares 9, 16 aur 8 hain. Bed 3 akela jeetta hai. Agar bed 2 (3, -1) par hota, to uska square bhi 8 hota: jawab bed 2 aur count 2 hota.

**Kyun ye example?** Yahan sabse paas wala bed wo nahi jiska ek axis par farq sabse chhota hai, isliye poora dx² + dy² zaroori hai.

### Brute force

Har bed ko har doosre bed se compare karo aur jinhe koi nahi harata unhe rakho. 30000 beds par ye 900 million checks hain.

### Optimal

Numbers `a, b ≥ 0` ke liye, agar `a < b` to `√a < √b`: aisa na hota to `√a ≥ √b` hota, aur dono taraf square karne par `a ≥ b` aata. To square root kabhi nahi badalta ki kaun si doori chhoti hai, aur `dx² + dy²` seedha compare ho sakta hai. Ye zyada se zyada 2·10^18 hai, jo 64 bits me exact aata hai. Ek baar chalo, sabse chhoti value, uska pehla bed aur count rakho.

## Code likho

Input padho, `nearestBed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-nearest-bed-to-the-door-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `sqrt` ya `hypot` lagakar phir barabari check karna.

**Dooriyan compare karni hon to unke squares compare karo aur integers me hi raho.**
