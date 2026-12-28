## Samasya

**Batao ki table length 1 ke arrow ko kitna stretch kar sakti hai, pehle sabse achhi direction mein, phir usse right angle par sabse achhi mein, aur aage bhi aise hi.**

```text
Input   Output
2       3.000000 1.000000
2 3     2.449490 0.000000
1 2 0
0 2 1
3 2
1 1
1 1
1 1
```

Case 1 mein chhota square `[[5, 4], [4, 5]]` hai. Uske eigenvalues 9 aur 1 hain, isliye stretches 3 aur 1 hain.

## Samasya samjho

- In numbers ko table ke singular values kehte hain.
- Ye $\min(m, n)$ hote hain, zero ko gin kar.
- Inke squares ka sum table ke saare numbers ke squares ke sum ke barabar hai, jaldi check karne ka achha tareeka.

> **Note:** Table ka square lene se digits jaate hain. Pehle wale ke lagbhag $10^{-8}$ se chhota stretch noise mein kho jaata hai. Isliye statement mein limit hai, aur isliye libraries seedha `A` par kaam karti hain.

## Hal tak pahuncho

### Example 1: ek 2 x 2 table

Rows (4, 0) aur (3, 5) lo. Rows ka rows se product `[[16, 12], [12, 34]]` hai. Uske diagonal ka sum 50 hai aur determinant 544 - 144 = 400. Isliye eigenvalues 40 aur 10 hain, aur stretches 6.324555 aur 3.162278.

**Kyun ye example?** Table ke apne eigenvalues 4 aur 5 hain. Wo stretches nahi hain.

### Brute force

Columns ke pairs ko ghumao jab tak sab right angle par na aayein, phir unki length padho. Ye exact hai par lambe columns par dheema.

### Optimal

$A x$ ki length ka square $x^\top A^\top A x$ hai. Length 1 ke arrows par iski sabse badi value $A^\top A$ ka sabse bada eigenvalue hai. Baaki right angle par milte jaate hain. Agar $A^\top A v = \lambda v$ ho, to $A v$ usi $\lambda$ ke saath $A A^\top$ ka eigenvector hai. Isliye dono squares ke non-zero eigenvalues same hain, aur chhota wala kaafi hai. 4 rows aur 20000 columns par wo 4 x 4 table hai.

## Code likho

Input padho, `stretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · s + s^3), where s = min(m, n) hai aur extra space O(s^2) hai.

Aam galti: Lagbhag -0.0000001 wale eigenvalue ka root le lena. Use 0 hona chahiye tha, par root `nan` deta hai.

**Chhoti side ka square banao, eigenvalues lo, root lo.**
