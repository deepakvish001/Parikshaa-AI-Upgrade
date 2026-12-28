## Samasya

**Mini-batch training ka ek pass theek karo taaki step ki lambai batch ki rows ki ginti par na tike.**

```text
Input        Output
1            1.50000000 1.50000000
2 1 2 0.25
1 2
1 4
```

Miss -2 aur -4 hain. Do rows ka average lene par dono gradients -6 hain, isliye dono parameters 0 se 1.5 par jaate hain.

## Samasya samjho

- Batch ka loss mean hai, isliye uska gradient bhi mean hai.
- Aakhri batch chhota ho sakta hai aur uski rows ki apni ginti hai.
- Bias ka gradient bhi weights jaise hi banta hai.

> **Note:** Ek row mein sum aur mean ek hi number hain. Isliye 1 ke batch wala test ye galti kabhi nahi dikhata.

## Hal tak pahuncho

### Example 1: wahi train teen baar likhi hui

Ek row x = 1, y = 4, shuruaat 0 se: gradient 2·(-4) = -8. Teen copies ka jod -24 hai, par unka mean ab bhi -8 hai. Rate 0.1 par sahi step 0.8 hai, abhi ka 2.4.

**Kyun ye example?** Copies koi nayi jaankari nahi deti, isliye sahi step badalna nahi chahiye.

### Brute force

Batch ki rows par loop chalao, har derivative jodo aur ginti se divide karo. Sahi hai par seedhe Python mein dheema.

### Optimal

`rows.T @ miss` ek hi product mein batch ka sum deta hai. Use aur misses ke sum ko `len(rows)` se divide karo, baaki sab waisa hi rehne do.

## Code likho

Input padho, `one_pass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n + k) hai.

Aam galti: `size` se divide karna. Ye tab tak chalta hai jab tak aakhri batch chhota na ho, phir wo step zyada chhota ho jaata hai. Rate ghatana sirf ek batch size ke liye galti chhupata hai.

**Loss mean hai to har gradient bhi wahi mean hona chahiye.**
