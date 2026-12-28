## Samasya

**Har shabd aur context ke liye batao ki wo ittefaq se kitna zyada milte hain, aur zyada na ho to 0.**

```text
Input   Output
1       0.415037 0.000000 0.000000
2 3 1   0.000000 1.000000 1.000000
4 0 0
2 1 1
```

Shabd 0 ki saari 4 mulaqatein context 0 se hain, par ye context aam hai, isliye value sirf 0.415037 hai.

## Samasya samjho

- Rows shabd hain, columns contexts; power sirf columns par lagta hai.
- Naye context shares apne hi sum se bhaag hote hain, isliye unka sum 1 hai.
- Value 1 yaani ittefaq se dugna, 2 yaani chaar guna.

> **Note:** Rare contexts ek do mulaqaton se hi bahut badi value pa lete hain. Power unka share thoda uthata hai, aur unki values neeche aati hain.

## Hal tak pahuncho

### Example 1: do shabd, do contexts, power 0.5

Rows (4, 4) aur (12, 0) hain, isliye N = 20. Columns ka sum 16 aur 4, unke root 4 aur 2, aur shares 0.6667 aur 0.3333 hain. Row 0 ka share 0.4 hai. Uske cells ke ratio 0.2 / 0.26667 = 0.75 aur 0.2 / 0.13333 = 1.5 hain, isliye values 0 aur 0.584963. Row 1 ka ratio 0.6 / 0.4 = 1.5 hai, isliye 0.584963, aur 0.

**Kyun ye example?** Row 0 mein ginti barabar hai, phir bhi sirf rare context ittefaq se upar hai.

### Brute force

Har cell ke liye row aur column dobara jodo. 1000 by 60 ki table mein 60,000 cells guna 1060 steps, lagbhag 64 million.

### Optimal

Row sums, column sums aur total ek baar lo. Column sums ko power do aur unke sum se bhaag do. Word shares ka column guna context shares ki row ittefaq ki table deta hai. Phir logarithm sirf ginti wale cells mein lo, aur 0 par kaato.

## Code likho

Input padho, `company_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W K) hai aur extra space O(W K) hai.

Aam galti: Pehle logarithm lena aur baad mein safai karna. Khaali row 0 / 0 deti hai, jo not-a-number hai, aur usme aur 0 mein se bada bhi not-a-number hi rehta hai.

**Ginti ko ittefaq se milao, zero se nahi.**
