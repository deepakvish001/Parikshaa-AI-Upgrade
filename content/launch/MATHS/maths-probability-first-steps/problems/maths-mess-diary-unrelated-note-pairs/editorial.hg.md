## Samasya

**Diary notes ke independent pairs gino.**

```text
Input   Output
4 4     4
1111
1001
0101
0001
```

Notes 1 aur 2, 4 me se 2-2 din haan hain aur saath me 1 din, aur 1 × 4 = 2 × 2. Note 4 har din haan hai, jisse teen aur pairs milte hain. Total 4.

## Samasya samjho

- Har line ek din hai, aur usme har position ek note hai.
- Din barabar chance se chuna jaata hai, to probability matlab dino ki ginti bhaag `n`.
- Jo note kabhi haan nahi, ya hamesha haan hai, wo har doosre note se independent hai.

> **Note:** Independent ka matlab "kabhi saath nahi" nahi hai. Jo notes kabhi saath nahi hote, wo aam taur par ek doosre par depend karte hain.

## Hal tak pahuncho

### Example 1: das dino par do notes

10 din lo. Note A 5 din haan hai, note B 4 din, aur dono 2 din. Tab `P(A) × P(B) = 0.5 × 0.4 = 0.2`, aur `P(A and B) = 0.2`. Integers me: `2 × 10 = 20` aur `5 × 4 = 20`, to ye independent hain. Agar dono 3 din hote, to `30`, `20` ke barabar nahi.

**Kyun ye example?** Isme ek hi check pehle probability se aur phir poore numbers se dikhta hai.

### Brute force

Har pair ke liye din dobara gino aur teen fractions banao. Zyada se zyada 190 pairs hain, to ye sahi hai, bas fraction ke kaam se slow hai.

### Optimal

Har note ke haan wale din gino. Har pair ke common din `c` gino aur `c * n == a * b` check karo. Ye `c / n = (a / n) × (b / n)` wala niyam hai jise `n × n` se multiply kiya, isliye kuch round nahi hota.

## Code likho

Input padho, `countFreePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-diary-unrelated-not-run]]

Time complexity O(n · m²) hai aur extra space O(n · m) hai.

Aam galti: decimal numbers ko `==` se milana. `0.1 * 0.3` exact store nahi hota, to ek sahi pair chhoot sakta hai.

**Probability ko exact milana ho to cross multiply karo aur integers me hi raho.**
