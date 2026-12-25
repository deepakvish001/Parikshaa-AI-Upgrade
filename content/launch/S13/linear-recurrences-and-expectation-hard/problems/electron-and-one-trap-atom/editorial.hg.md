## Samasya

**Atom `s` se hops ki expected ginti nikaalo, har us atom ke liye alag se jo trap ho sakta hai.**

```text
Input   Output
3 1 2   2 0 2
1 1
1 1
1 1
```

Bina trap ke times 3, 4, 3 hain. Atom 1 ka trap 2/3 chance se milta hai aur tab 3 hops bachata hai: 4 - 2 = 2.

## Samasya samjho

- Har sawaal me theek ek trap hai.
- Hops trap ke upar se kood sakte hain.
- `s` par trap ho to 0.

> **Note:** Bina trap ke equations ek band banati hain: atom `i` sirf `b` tak ki doori wale atoms se milta hai.

## Hal tak pahuncho

### Example 1: do atoms, saare weights 1, b = 1, s = 1, trap 2 par

Bina trap ke E = 2, 2. Rows (2, -1) aur (-1, 2) wali matrix ka inverse 1/3 · (2, 1; 1, 2) hai. Atom 2 par jaane ka chance (1/3) / (2/3) = 1/2 hai. Jawab 2 - 1/2 · 2 = 1 hai.

**Kyun ye example?** Sahi hai, kyunki us trap ke saath atom 1 se har hop experiment khatam karta hai.

### Brute force

Har trap ke liye band system solve karo. Ye n guna n · b² steps hain, yaani kuch billion.

### Optimal

Trap ke saath aur bina trap ki walks `i` par pehli visit tak ek jaisi hain. Uske baad E[i] hops bachte hain. `s` se `i` ki visits ek factor tak G[s][i] hain, aur khud `i` se usi factor ke saath G[i][i], to quotient hi chance hai. Matrix ko ek baar L · D · U me todo. Inverse ki row s transposed factors ke saath ek solve hai. Atom n se neeche aate hue, diagonal ke paas inverse ki har nayi row aur column apne aage ki window se milti hai.

## Code likho

Input padho, `hopsWithTrap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:electron-and-one-trap-atom-run]]

Time complexity O(n · b²) hai aur extra space O(n · b) hai.

Aam galti: expected visits guna E[i] ghatana. Sirf pehli visit gini jaati hai.

**Ek badli hui jagah ek quotient hai, agar inverse ka diagonal pata ho.**
