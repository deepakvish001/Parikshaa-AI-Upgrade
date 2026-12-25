## Samasya

**Dino ki ek range me wo din dhundho jo contract level ke upar naya record banate hain, aur unke extra units jodo.**

```text
Input          Output
6 4            3 13
4 7 6 9 9 12   2 15
2 1 6 5        2 12
2 3 5 0
1 2 10 0
2 1 6 5
```

Level 5 ke saath demands 4, 7, 6, 9, 9, 12 me records 7, 9 aur 12 hain. Extra units 2, 4 aur 7 hain, jinka jod 13 hai.

## Samasya samjho

- Level `h` pehle record ka kaam karta hai.
- Barabar demand naya record nahi hai.
- Output me pehle ginti, phir extra units ka total.

> **Note:** Ek din badalne se uske baad ke kai penalty days ban ya mit sakte hain.

## Hal tak pahuncho

### Example 1: do halves aur ek limit

Level 4 ke saath halves 3 8 aur 5 9 lo. Left half se record 8 banta hai. To right half ko limit 8 se gino, 4 se nahi: sirf 9 gina jaata hai. Kul 8 aur 9 penalty days hain, 4 + 5 = 9 extra units.

**Kyun ye example?** Demand 5 level se upar hai par left half ne use chhupa diya.

### Brute force

Range ke din padho aur record rakho. Ek sawaal 30000 steps tak leta hai, to sab sawaal milkar karib 9 · 10^8.

### Optimal

Left hissa right hisse par sirf apne maximum se asar karta hai. Har node me maximum rakho, aur un records ki ginti aur sum jo right child left child ke maximum ke saath jodta hai. Kisi limit ke saath node ginne ke liye: maximum limit se upar nahi to kuch nahi. Left child ka maximum limit se upar nahi to right jao. Warna right child ki rakhi values ab bhi sahi hain, to unhe jodo aur left jao. Ek hi raasta, isliye ek jod O(log n) hai. Sawaal yahi walk apne covering nodes par chalata hai aur har ek ke baad limit badhata hai. Aakhir me `count · h` ghatao.

## Code likho

Input padho, `recordDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:record-demand-days-above-contr-run]]

Time complexity O((n + q · log n) · log n) hai aur extra space O(n) hai.

Aam galti: right child ke records akele gin kar rakhna. Unme left maximum se neeche wale din bhi aa jaate hain.

**Jab left side sirf limit badhati hai, to right side ka jawab usi limit ke saath rakho.**
