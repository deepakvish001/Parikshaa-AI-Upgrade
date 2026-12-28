## Samasya

**Aisi layer chalao jiski memory us raftaar se mitti aur likhi jaati hai jo har word khud tay karta hai.**

```text
Input   Output
1       1.386294 4.772589
2 2 1   3.119162 3.772589
1 2     3.119162
2 1     2.772589
0 0
0 0
0 0
1 0
0 1
1
0
0 1
```

Sabka step size log 2 hai. Word 1 ke baad memory 0.693147 aur 1.386294 hai. Word 2 pehli ko aadha karta hai aur doosri ko chhod deta hai, 2.772589 aur 1.386294 jodta hai, aur C = 1 se padha jaata hai.

## Samasya samjho

- Step size channel ka hota hai, `B` aur `C` memory ki jagah ke; memory mein dono hain.
- Step size do baar aata hai: purani memory mitata hai aur likhi jaane wali cheez ko scale karta hai.
- Pehle word likha jaata hai, uske baad memory padhi jaati hai.

> **Note:** Yahan bekaar word chhota sa step chunkar memory ko lagbhag waisa hi chhod sakta hai.

## Hal tak pahuncho

### Example 1: ek channel, ek jagah

G = 0 aur g = 0 se step 0.6931 hai. P = 2, U = R = 1, D = 0 lo. Word 1: memory 0.6931 x 1 x 1 = 0.6931, output 0.6931. Word 2: purana hissa exp(-1.3863) = 0.25 rakhta hai, yaani 0.1733, aur 0.6931 x 2 x 2 = 2.7726 judta hai. Memory 2.9459, output 2 x 2.9459 = 5.8918.

**Kyun ye example?** Isme mitna, likhna aur padhna teen alag factors ke saath ek hi line mein dikhte hain.

### Brute force

Formulas ko chaar loops se chalao. Sahi hai, par Python ka samay laakhon chhote products mein jaata hai.

### Optimal

Jo sirf word par tika hai wo pehle, poore text ke liye: steps (n, d), `B` aur `C` (n, N). Phir ek table lekar words par chalo: step shape (d, 1) ka column bankar shape (d, N) wale `P` se milta hai, aur step guna x ka column `B` ki row se. Step size ke liye `logaddexp(0, z)` lo, jo exp(z) banaye bina log(exp(0) + exp(z)) deta hai.

## Code likho

Input padho, `read_with_gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d (d + N)) hai aur extra space O(n (d + N) + d N) hai.

Aam galti: log(1 + exp(z)) seedha likh dena. z = 710 par ye infinite hai, aur infinity guna rate 0 number hi nahi hai, isliye ek word aage ka sab bigaad deta hai.

**Selective ka matlab hai ki word step chunta hai, aur step tay karta hai kya mitega aur kya rahega.**
