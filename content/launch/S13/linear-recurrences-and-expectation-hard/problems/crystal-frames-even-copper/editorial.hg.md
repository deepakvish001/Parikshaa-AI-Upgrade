## Samasya

**Aise graph me jiske edges chhote hain, even copper edges wale spanning trees gino.**

```text
Input   Output
4 4 2   2
1 2 0
2 3 1
1 3 0
3 4 1
```

Kul 3 frames hain, aur unme se 2 me do copper rods hain.

## Samasya samjho

- Frame me hamesha theek `n - 1` rods hoti hain.
- Ek hi jode ki rods alag alag rods hain.
- Ek atom ho to khaali frame gina jaata hai.

> **Note:** Determinant ek atom chhod deta hai. Aakhri ko chhodne se band bana rehta hai.

## Hal tak pahuncho

### Example 1: teen atoms, rod 1-2 copper, rods 1-3 aur 2-3 silver

Signs ke saath atom 1 ka diagonal number -1 + 1 = 0 hai. Atoms 1 aur 2 ki matrix [0, 1], [1, 0] hai. Rows badlo: product 1 hai, aur sign se -1 milta hai. Saare frames: 3. To (3 - 1) / 2 = 1 even frame, jisme do silver rods hain.

**Kyun ye example?** Pehla pivot 0 hai, par determinant nahi. Ye sirf negative weights ki wajah se hota hai.

### Brute force

n - 1 rods ke saare chunav karib 15 rods ke baad namumkin hain. Poori matrix ko n³ steps chahiye, karib 8 · 10^12.

### Optimal

Weighted matrix ka determinant saare trees par weights ka product jodta hai. Copper weight 1 ho to wo even + odd hai, copper weight -1 ho to even - odd. Sum ka aadha jawab hai. Rods chhoti hain, to row r, r - d se r + d ke bahar khaali hai. Har column me sirf d + 1 rows me number ho sakta hai. Jo 0 na ho use pivot lo, rows badlo, sign palto, aur baaki saaf karo. Badli hui row right me 2d jagah tak jaati hai, to utne numbers rakho.

## Code likho

Input padho, `evenCopperFrames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crystal-frames-even-copper-run]]

Time complexity O(m + n · d²) hai aur extra space O(n · d) hai.

Aam galti: diagonal number 0 hote hi 0 lauta dena, jaisa connected graphs ki seedhi ginti me kar sakte hain.

**Weight -1 even ko odd se alag karta hai, aur band determinant ko sasta banata hai.**
