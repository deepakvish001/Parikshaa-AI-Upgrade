## Samasya

**Har pal ka score nikalo aur score zero ya zyada ho to darwaza kholo.**

```text
Input     Output
2         1 0 1
3 2 -5    2
2 1       0
2 1       0
1 2
3 0
1 3 4
-1 -2 0
3 1 9
```

Pehla pal 2 · 2 + 1 · 1 − 5 = 0 deta hai, aur zero par darwaza khulta hai. Doosra −1 deta hai aur teesra 1.

## Samasya samjho

- `X` ki har row ek pal hai, aur sab pal ke weights aur bias wahi hain.
- Step score ka size bhool jaata hai: 1 aur 1000 dono `1` dete hain.
- Doosra jawab pehle jawab ke ones ki ginti hai.

> **Note:** Darwaza tabhi khulta hai jab weighted sum minus bias tak pahunche. Bias −5 ho to sum kam se kam 5 chahiye, isliye chhota bias darwaze ko sakht banata hai.

## Hal tak pahuncho

### Example 1: lift ka darwaza

Weights 3 aur −2, bias −1. Readings 1 aur 1 se 3 − 2 − 1 = 0 milta hai, to khulega. Readings 1 aur 2 se −2 milta hai, to band rahega.

**Kyun ye example?** Ek score theek zero par girta hai, aur sirf wahin do samajhdaar log alag jawab de sakte hain.

### Brute force

Har pal par loop chalao, ek ek sensor se score banao aur zero se compare karo. Isme `n · d` steps lagte hain.

### Optimal

`X @ w + b` ek line mein saare scores bana deta hai. Us array ko zero se compare karne par har row ka `True` ya `False` milta hai, `astype` unhe one aur zero banata hai, aur unka sum ginti hai.

## Code likho

Input padho, `door_opens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n) hai.

Aam galti: `z > 0` likhna. Whole numbers aksar zero par aate hain, aur har baar darwaza band rahega jabki niyam kholne ko kehta hai.

**Pehle score, phir sirf ek sawaal: kya wo zero ya zyada hai?**
