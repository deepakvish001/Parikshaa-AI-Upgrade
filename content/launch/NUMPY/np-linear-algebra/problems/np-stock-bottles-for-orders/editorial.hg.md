## Samasya

**Har order ke grams banane ke liye har bottle ke kitne cups chahiye?**

```text
Input   Output
1       2.00000000 0.00000000
2 2     0.00000000 2.00000000
2 0
0 4
4 0
0 8
```

Table diagonal hai, isliye har salt apni hi bottle se aata hai aur har order ek division hai.

## Samasya samjho

- `A` ki row `i` ek salt hai, column `j` ek bottle.
- Har order usi system `A x = b` ka ek right-hand side hai.
- Answer mein cup ke fractions ho sakte hain.

> **Note:** saare orders ke liye table wahi rehti hai, isliye unhe saath mein solve karna theek hai.

## Hal tak pahuncho

### Example 1: do bottles jinmein salts share hote hain

`A = [[3, 1], [1, 3]]` aur order `[5, 7]` lo. Chahiye `3x + y = 5` aur `x + 3y = 7`. Pehli se `y = 5 - 3x`. Doosri mein daalo: `x + 15 - 9x = 7`, to `x = 1` aur `y = 2`. Yaani bottle 1 ka 1 cup aur bottle 2 ke 2 cups.

**Kyun ye example?** dono bottles dono salts mein judti hain, isliye sirf diagonal se divide karna galat ginti dega.

### Brute force

Har order ke liye alag se haath se unknowns hatao. Ye sahi hai, par `A` par wahi kaam `k` baar dohraata hai aur plain Python mein dheere chalta hai.

### Optimal

`np.linalg.solve(A, B)` ek hi call mein `B` ke har column ke liye system solve karta hai. Hamare orders rows mein hain, isliye `B.T` dete hain aur answer ko wapas transpose karte hain. `np.linalg.inv(A) @ B.T` bhi likh sakte ho, par `solve` kam kaam karta hai aur precision kam khota hai, isliye wahi aadat achhi hai.

## Code likho

Input padho, `cups_needed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n³ + k · n²) hai aur extra space O(n² + k · n) hai.

Aam galti: transpose bhool jaana, ya result ko integer array mein likhna, jo chupchaap fractions kaat deta hai.

**Jab sirf solution chahiye, to inverse mat banao.**
