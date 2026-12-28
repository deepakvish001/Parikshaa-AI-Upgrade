## Samasya

**Har fund ke roz ke gains se uski total growth nikaalo, aur growth bahut chhoti ho tab bhi digits sahi rakho.**

```text
Input         Output
1             4.000000000003e-12 3.200000000000e-01 -7.500000000000e-01
3 2
1e-12 3e-12
0.1 0.2
-0.5 -0.5
```

Fund 1 4e-12 se zara sa zyada badhta hai, fund 2 0.32 se, aur fund 3 apna teen chauthai paisa khota hai.

## Samasya samjho

- Ek row ek fund hai, isliye sum `axis=1` par chalta hai.
- Chhoot jawab ke size ke hisaab se hai: 4e-12 ki growth ke liye 1e-16 ki galti bhi bahut zyada hai.
- Nuksaan negative gain hai; formula wahi rehta hai.

> **Note:** Model training aur bank ke byaaj mein bhi yahi dikkat aati hai: bahut saare steps, har ek 1 ke bahut paas ke number se multiply karta hai.

## Hal tak pahuncho

### Example 1: do chhote din

Gains 2e-10 aur 3e-10. `1 + g` ke logs lagbhag gains hi hain, aur unka sum lagbhag 5e-10 hai. Wapas aane par 5e-10 aur product 6e-20 milta hai. Float ye sab aasani se rakhta hai, kyunki saath mein koi 1 store nahi hai.

**Kyun ye example?** Isse dikhta hai ki chhote numbers akele aaram se aa jaate hain. Sirf paas wala 1 unke digits ko bahar dhakelta hai.

### Brute force

Factors ko 16 ki jagah 60 digits se multiply karo. Ye sahi hai, par har multiplication software mein hota hai, NumPy se bahut dheema.

### Optimal

Product ka log logs ka sum hota hai. `np.log1p(gains)` seedhe gains se `1 + g` ke logs deta hai. Har row mein jodo, phir `np.expm1` us sum ko product minus 1 bana deta hai.

## Code likho

Input padho, `total_growth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: Sambhal kar kaam sirf ek sire par karna. `np.exp(s) - 1` se wapas aane par phir 1 ke paas ka number store hota hai aur wahi digits kho jaate hain.

**Jis chhote number ke digits baad mein chahiye, use 1 ke saath mat baithne do.**
