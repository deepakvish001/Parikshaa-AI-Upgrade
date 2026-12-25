## Samasya

**Right-angled triangles gino aur wo khamba batao jo sabse zyada ka corner hai.**

```text
Input   Output
4       4 1 1
0 0
2 0
0 2
2 2
```

Khambe side 2 ka square banate hain. Har corner par square ki do sides 90 degree par hain, to 4 triangles hain aur har khambe ka 1.

## Samasya samjho

- Triangle me zyada se zyada ek right angle hota hai, to corner se ginne par har triangle ek hi baar aata hai.
- Corner se khambe tak ki arm pair `(dx, dy)` hai. Do arms 90 degree par tab hain jab `dx1*dx2 + dy1*dy2 = 0` ho.
- Coordinates bade hain, isliye decimal numbers par bharosa nahi kar sakte.

> **Note:** Quarter turn pair `(dx, dy)` ko `(-dy, dx)` bana deta hai, aur wo integers hi rehta hai.

## Hal tak pahuncho

### Example 1: ek khambe se teen arms

Ek khambe se arms (2,4), (-6,3) aur (5,0) hain. Reduce karne par (1,2), (-2,1) aur (1,0). (-2,1) ko ek baar clockwise ghumao to (1,2) milta hai. To pehli do arms ka result same hai, ek me 0 turn aur ek me 1 turn: ek right angle. Teesri arm ka koi saathi nahi.

**Kyun ye example?** Dono perpendicular arms ki length alag hai, isliye match sirf reduced form me dikhta hai.

### Brute force

Har khambe ke liye baaki khambon ka har pair lo aur dot product check karo. 1200 khambon par ye karib 860 million checks hain, bahut slow.

### Optimal

Corner fix karo. Har arm ko `dx` aur `dy` ke gcd se reduce karo, taaki har ray ka ek hi naam ho. Use quarter turns se ghumao jab tak `dx > 0` aur `dy >= 0` na ho, aur turns ki parity rakho. Do rays me 90 degree ka farak tabhi hai jab unme 1 ya 3 quarter turns ka farak ho, yaani first quadrant wala pair same aur parity alag. To jis group me `e` even aur `o` odd rays hain wo `e * o` triangles deta hai. Groups ko jodne se har pair ek baar, aur corners ko jodne se har triangle ek baar ginta hai. Cost O(n^2 log n) hai.

## Code likho

Input padho, `rightCorners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-festival-pole-right-corn-run]]

Time complexity O(n^2 log n) hai aur extra space O(n) hai.

Aam galti: slopes ko decimal numbers ki tarah compare karna, ya gcd se divide karna bhool jaana.

**Perpendicular matlab quarter turn, aur quarter turn me integers exact rehte hain.**
