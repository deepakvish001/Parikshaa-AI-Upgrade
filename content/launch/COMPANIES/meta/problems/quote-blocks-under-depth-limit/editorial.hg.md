## Samasya

**Kam se kam characters hatao taaki brackets match karein aur kabhi k se zyada gehre na hon.**

```text
Input    Output
6 1      2
(()())
```

Limit 1 me doosra `(` nahi rakh sakte. Uske baad wala `)` pehle block ko band karta hai, ek aur pair banta hai, aur aakhri `)` ke paas band karne ko kuch nahi.

## Samasya samjho

- `k` batata hai ek saath kitne blocks khule ho sakte hain, total blocks ki ginti nahi.
- Matching bache hue message par hoti hai, to purane partners badal sakte hain.
- `k = 0` ho to har bracket hatana padta hai.

> **Note:** Partners badal sakte hain, isliye pehle match karke gehre pairs kaatna zyada delete karta hai.

## Hal tak pahuncho

### Example 1: ek quote ke andar teen replies

`(()()())` lo aur k = 1. Pehle match karne par depth 2 par teen andar ke pairs milte hain, to 6 delete honge. Lekin pehla `(`, uske baad ka `)`, phir do aur pairs rakho to sirf 2 delete hote hain.

**Kyun ye example?** Ye do ideas ko alag karta hai: gehre pairs kaatna aur result ko left se right banana.

### Brute force

Khule blocks ki har ginti ke liye ab tak ke kam se kam deletions rakho. k aur n 200000 ke paas hon to ye billions of steps hai.

### Optimal

Khule blocks ka ek counter rakho. `(` tab lo jab counter `k` se kam ho, `)` tab lo jab counter 0 se bada ho, warna delete karo. Aakhir me jo openings khuli bachin unhe bhi delete karo. Isse zyada koi nahi rakh sakta: bracket tabhi mana hota hai jab use rakhna namumkin ho.

## Code likho

Input padho, `fewestDeletes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quote-blocks-under-depth-limit-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle saare matched pairs nikaalna aur phir k se gehre pairs hatana.

**Depth limit ho to poori matching sudhaarne ke bajaay jawab left se banao.**
