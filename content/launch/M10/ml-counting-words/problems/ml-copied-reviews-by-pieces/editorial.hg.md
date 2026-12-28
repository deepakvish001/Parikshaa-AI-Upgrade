## Samasya

**Reviews ka har wo pair batao jiske signatures kam se kam `need` entries mein barabar hain, estimate aur asli samaanta ke saath.**

```text
Input                Output
1                    1
3 3 4 2147483647 2   0 1 1.000000 0.666667
7 90 411 1100
5 1000 20 3
good chai
good chaat
cold lassi
```

"good chai" aur "good chaat" ke 9 pieces mein se 6 saanjhe hain, isliye asli samaanta 0.666667 hai, aur unke signatures report hone laayak entries mein barabar hain.

## Samasya samjho

- Space bhi character hai aur pieces mein aata hai.
- Dohraye gaye pieces ek baar gine jaate hain, isliye `k` = 2 par "aaaa" ka ek hi piece hai.
- Pair signature se chuna jaata hai; `J` sirf uske saath print hota hai.

> **Note:** `m` chhota ho to estimate kaafi galat ho sakta hai. Zyada entries use sach ke paas laati hain.

## Hal tak pahuncho

### Example 1: do bahut chhote reviews

`k` = 2 par "mast" se ma, as, st milte hain aur "masta" se ma, as, st, ta. Chaar mein se teen pieces saanjhe hain, isliye `J` = 0.75. 8 entries ke signatures lagbhag 6 mein barabar honge.

**Kyun ye example?** Ek extra letter sirf ek piece jodta hai, isliye chhote badlaav se samaanta oonchi rehti hai.

### Brute force

Har piece ko seedhe loops se hash karo. 400,000 pieces aur 128 rules par ye lagbhag 51 million dheeme steps hain, aur pairs ka kaam alag.

### Optimal

Set se pieces milte hain. Unke numbers column mein rakho, row `a` se multiply karo, `b` jodo aur remainder lo: pieces by rules ki table. Uske columns ki sabse chhoti values signature hain. Signature table ko khud se compare karne par sab pairs ki barabar entries gin jaati hain, aur set intersection sirf report hone wale pairs ka chahiye.

## Code likho

Input padho, `copied_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L · m + n^2 · m) hai aur extra space O(L + n^2 · m) hai.

Aam galti: Sabse chhoti value ke baad remainder lena. Remainder hi kram ko milata hai, uske bina har rule usi ek piece ko chunta.

**Jab sirf ye poochna ho ki do texts kitne milte hain, to kuch sabse chhote numbers poore text ki jagah le sakte hain.**
