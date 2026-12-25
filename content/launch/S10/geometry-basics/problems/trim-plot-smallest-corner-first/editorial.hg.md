## Samasya

**Convex plot ke k corners hatao, sabse chhota corner triangle pehle, phir strictly andar ke grid points gino.**

```text
Input   Output
6 2     2 14
0 0
4 0
7 2
4 4
0 4
-1 2
```

Patthar 6 ka triangle sabse chhota hai aur wo pehle hatta hai. Uske baad patthar 2 twice area 8 ke saath jeetta hai. Patthar 1, 3, 4 aur 5 bachte hain aur Pick's theorem 14 deta hai.

## Samasya samjho

- Triangle abhi ke padosiyon se banta hai, shuru ke padosiyon se nahi.
- Barabari me sabse chhota patthar number.
- `k = 0` ho to patthar ki jagah 0 print karo.

> **Note:** Convex plot se corner hataane par wo convex hi rehta hai, to triangle hamesha asli hota hai.

## Hal tak pahuncho

### Example 1: ek ubhaar wala square

Patthar `(0,0)`, `(2,-1)`, `(4,0)`, `(4,4)`, `(0,4)` aur k = 1 lo. Patthar 2 ke triangle ka twice area 4 hai, baaki bahut bade. Uske hatne par side 4 ka square bachta hai jiske andar 9 points hain.

**Kyun ye example?** Ubhaar chhota hai, isliye wahi pehle jaata hai aur jawab check karna aasaan hai.

### Brute force

Har step me saare triangles nikaalo aur sabse chhota hatao. Ye `n·k`, yaani karib 450 million steps hai.

### Optimal

Har patthar ka pichhla aur agla patthar rakho. Har patthar ka `(twice area, number)` priority queue me daalo. Sabse chhota nikaalo. Patthar hat chuka ho ya uska area badal gaya ho to chhod do. Warna use hatao, padosiyon ko jodo aur unke naye areas push karo. k removals ke baad bache pattharon par shoelace aur har side ka gcd nikaalo, phir Pick: `I = (2A − B)/2 + 1`.

## Code likho

Input padho, `trimPlot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trim-plot-smallest-corner-firs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: queue ki purani entry par bharosa karna. Hataane ke baad padosi ka triangle bada ho jaata hai.

**Lazy deletion se simple heap badalti values sambhaal leta hai.**
