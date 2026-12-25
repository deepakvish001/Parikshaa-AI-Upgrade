## Samasya

**`x` wali line me peeche se `k`-we student ka naam batao, ya `-1`.**

```text
Input         Output
6 2 3         3
3 0 2 1 0 5
```

Student 2 ki line `2, 3, 1, 4` hai, to peeche se ginne par 4, 1, 3 aate hain.

## Samasya samjho

- `ahead` leader ki taraf point karta hai.
- Lines kai ho sakti hain; sirf `x` wali matter karti hai.
- Aakhri student peeche se pehla hai.

> **Note:** Kisi ko do students nahi pakadte, to har student ke peeche zyada se zyada ek hota hai.

## Hal tak pahuncho

### Example 1: paanch ki ek line

Line aage se peeche `5, 2, 4, 1, 3` hai, `x` 2 aur `k` 2 hai. 2 se peeche chalo: 4, 1, 3. Ab ek kadam aage 1 deta hai, jo peeche se doosra hai.

**Kyun ye example?** `x` aage ke paas hai, to `x` se ginne wala program galat student deta hai.

### Brute force

Har kadam par poori list me dhundo ki current wale ko kaun pakde hai. 100000 students par ye 10^10 looks hai.

### Optimal

Ek pass me `behind[ahead[i]] = i` banao. `x` se `behind` par aakhri student tak jao, phir `ahead` par `k - 1` baar. `0` aaye to line chhoti hai.

## Code likho

Input padho, `fromBack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:freshers-dance-line-from-back-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `k - 1` ke bajaye `k` kadam lena.

**Links ulti taraf hon to pehle reverse links banao.**
