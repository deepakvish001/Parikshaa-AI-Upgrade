## Samasya

**Kai season numbers ke liye, jinmein kuch bahut bade hain, season $A^k x$ ki size (log mein) aur shape nikaalo.**

```text
Input        Output
1            1.609437912 1.000000000 0.000000000
2 4          2.708050201 0.333333333 1.000000000
1 2          3.806662490 0.777777778 1.000000000
3 2          1387.392973409 0.666666667 1.000000000
5 0
0 1 2 1000
```

`x` hai (2, 3) aur 3 guna (1, -1) ka sum. Season 2 mein hisse hain 16 guna (2, 3) aur 3 guna (1, -1), saath mein (35, 45).

## Samasya samjho

- Shape apne signs rakhti hai, isliye uski sabse badi entry -1 bhi ho sakti hai.
- Season 0 khud `x` hai, eigenvalue 0 ki taraf bhi.
- Ek table ke kai season numbers hain: bhaari kaam ek hi baar hota hai.

> **Note:** Isi wajah se lambe samay mein sabse bada eigenvalue faisla karta hai: baaki har hissa uske saamne sikudta jaata hai.

## Hal tak pahuncho

### Example 1: do tarah ke kapde

Rows (2, 0) aur (1, 1) wali table (1, 1) ki line ko 2 se aur (0, 1) ki line ko 1 se multiply karti hai. Shuruaat (3, 5) = 3 guna pehla + 2 guna doosra. Season 4 hai 48 guna (1, 1) aur 2 guna (0, 1): (48, 50).

**Kyun ye example?** Numbers itne chhote hain ki chaar table products se check ho jaate hain.

### Brute force

Har season table se multiply karo aur har baar sabse badi size se divide karo. Ye sahi hai, par ek crore seasons mein kai minute lagte hain.

### Optimal

`x` mein har eigenvector ki maatra ek linear system se nikaalo. Eigenvalues ko sabse badi size se divide karo, saare seasons ki powers ek table mein lo aur ek baar wapas multiply karo. Log hai `k` guna sabse badi size ka log, plus bachi hui sabse badi entry ka log.

## Code likho

Input padho, `far_seasons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + q n^2) hai aur extra space O(n^2 + q n) hai.

Aam galti: Solve karne ki jagah eigenvectors ki table ko palat kar use karna. Ye sirf symmetric table mein sahi hai.

**Apne eigenvectors ki taraf table bas numbers ki list hai, aur numbers ki power sasti hoti hai.**
