## Samasya

**Range ka current badlo aur range par res guna current ke square ka sum batao.**

```text
Input      Output
3 4        30
2 1 3      21
1 4 2      1
2 1 3
1 1 2 -3
2 1 3
2 2 2
```

Pehla jawab 2·1 + 1·16 + 3·4 = 30 hai. Sections 1 aur 2 me -3 jodne par currents -2, 1, 2 hain, to 21. Section 2 akela 1 deta hai.

## Samasya samjho

- `res` kabhi nahi badalta, sirf `cur` badalta hai.
- Current negative ho sakta hai, par uska square positive hi rehta hai.
- Jawab ko 64 bit chahiye.

> **Note:** Nayi garmi sirf purani garmi se nahi nikal sakti.

## Hal tak pahuncho

### Example 1: do sections

res 2 aur 3, currents 1 aur 5 lo. Sums R = 5, S = 17 aur Q = 77 hain. 2 jodo: Q = 77 + 4·17 + 4·5 = 165, yaani 2·9 + 3·49.

**Kyun ye example?** Isse dikhta hai ki poora block ek saath badalne ke liye teen numbers kaafi hain.

### Brute force

Ek ek section badlo aur jodo, sabse bade size par karib 1 billion steps.

### Optimal

r(a + x)² = r a² + 2x r a + x² r likho. Isliye node R, S aur Q rakhta hai. x jodne par Q me 2xS + x²R aur S me xR judta hai. Ruke hue additions seedhe jud jaate hain, aur istemal se pehle bachchon par push hote hain.

## Code likho

Input padho, `heatLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:line-sections-squared-current-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: Q se pehle S update karna. Tab Q naya S use karta hai aur zyada badh jaata hai.

**Jab update ke formula ko aur sums chahiye, to wo sums bhi node me rakho.**
