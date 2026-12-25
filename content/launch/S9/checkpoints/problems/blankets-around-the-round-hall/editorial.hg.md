## Samasya

**Number wale circle ki wo colourings gino jinme theek k barabar padosi pairs hain aur teen lagataar same nahi.**

```text
Input   Output
4       24
4 3 1   0
3 5 2   2
6 2 0   24
4 4 2
```

Sample 1 ke pehle sawaal me 4 cots me ek matching pair hai. Uski 4 jagah hain. Do cots chipkane par 3 ka circle bachta hai, jiski 3 colours se 6 colourings hain. To jawab 24 hai.

## Samasya samjho

- Cots par number hain, to ghumaayi colourings alag gini jaati hain.
- Matching pair n padosi pairs me se ek hai, cot n aur cot 1 wala bhi.
- Ek cot share karne wale do pairs teen lagataar same bana dete.

> **Note:** Agar k, n ke aadhe se zyada hai, to pairs alag nahi reh sakte aur jawab 0 hai.

## Hal tak pahuncho

### Example 1: chaar ke circle par do pairs

n 4, k 2 aur 3 colours lo. Pairs ya to edges 1-2 aur 3-4 hain, ya 2-3 aur 4-1. Chipkane par 2 ka circle bachta hai, jisme do alag colours chahiye: 6 tareeke. Jawab 12 hai.

**Kyun ye example?** Doosri choice cot 4 se cot 1 wala edge use karti hai, jise seedhi line wala formula bhool jaata hai.

### Brute force

m ki power n saari colourings try karo. Ye sirf bahut chhote circle par chalta hai.

### Optimal

Pehle tay karo ki kaunse pairs match karte hain; wo ek doosre ko chhoo nahi sakte. Circle par aise k edges ki choices gino: agar edge n-1 khaali hai to ye line wali choice C(n-k, k) hai; agar liya hai to uske dono padosi khaali hain, to C(n-k-1, k-1). Har chune pair ko ek cot me chipka do. Bachta hai t = n - k cots ka circle jahan saare padosi alag chahiye. Uski colourings (m-1)^t + (-1)^t (m-1) hain. Dono ginti guna karo. Factorials se har binomial turant milta hai.

## Code likho

Input padho, `countColourings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blankets-around-the-round-hall-run]]

Time complexity O(N + q log N), N is the largest n hai aur extra space O(N) hai.

Aam galti: circle ko line samajhna, pairs chunte waqt ya colour karte waqt.

**Pehle barabar pairs ki jagah tay karo, unhe chipkao, aur bachi cheez ki sahi colouring gino.**
