## Samasya

**Cells hilane wale operations ke push mein do galtiyan dhoondho aur theek karo, taaki har slope apne ghar ke cell mein utre.**

```text
Input                     Output
2                         2 4 2
3                         1 2 3 4 5 6 7 8
leaf 1 2                  2 1 2
leaf 3 2                  10 20
glue 0 0 1                2 3 2
10 20 30 40 50 60 70 80   30 40 50 60 70 80
2                         3 2 2 1
leaf 2 1 2                1 3 2 4
turn 0 2 0 1              3 2 1 2
5 6 7 8                   5 7 6 8
```

Case 1 mein 1 row 3 rows se judti hai; seed ko do barabar hisson mein kaato to 1 row ke page ko 2 rows milti hain. Case 2 teen axes ko turn karta hai, aur wahi turn dobara unhe wapas nahi laata.

## Samasya samjho

- Values hamesha sahi thi, isliye galti sirf push mein ho sakti hai.
- `reshape` theek hai: row by row padhne ka kram dono taraf ek hi hai.
- Ek hi sheet do baar judi ho to use do hisse milte hain, kyunki push jodta hai.

> **Note:** Purane tests ko dono galtiyan dikh hi nahi sakti thi. Do axes ki adla-badli apni wapsi khud hai, aur barabar sheets barabar hisson mein sahi kat jaati hain.

## Hal tak pahuncho

### Example 1: haath se ek turn

Page ki shape `(5, 6, 7)` aur `axes = (2, 0, 1)` lo. Result ki shape `(7, 5, 6)` hai. Phir se `(2, 0, 1)` se turn karo to `(6, 7, 5)` milta hai, jo galat hai. Har purana axis ab kahan hai? Axis 0 jagah 1 par, axis 1 jagah 2 par, axis 2 jagah 0 par. `(1, 2, 0)` se turn karne par `(5, 6, 7)` milta hai.

**Kyun ye example?** Teen alag sizes galti ko shape mein hi turant dikha dete hain; cube mein wo sirf numbers mein dikhti.

### Brute force

Har cell ko ek number do aur use tape se guzarne do. Tab aakhri page har slope ka ghar bata deta hai. Ye saral aur pakka sahi hai, par Python mein har sheet ke har cell par chalta hai.

### Optimal

Turn ke liye axes ko positive karo aur unka `np.argsort` lo: wo har purane axis ki naye kram mein jagah batata hai. Glue ke liye har sheet ka us axis par apna size lo aur jodte jao; aakhri ko chhodkar saare sums kaatne ki jagah hain. `np.split` aisi list le leta hai.

## Code likho

Input padho, `turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * N) hai aur extra space O(m * N) hai.

Aam galti: `np.argsort` ko seedhe `(-1, 0, 1)` par lagana. Wo -1 ko sabse pehle rakhta hai, jaise aakhri axis pehla ho.

**Cells hilane wale operations ko teen alag sizes se test karo, square se kabhi nahi.**
