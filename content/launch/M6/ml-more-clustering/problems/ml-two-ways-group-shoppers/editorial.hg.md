## Samasya

**Ek hi shoppers ko baantne ke do tareeke kitna milte hain, iske teen score nikaalo.**

```text
Input      Output
2          0.500000000 0.750000000 0.343711018
4          1.000000000 1.000000000 1.000000000
7 7 3 3
1 1 1 2
3
5 5 5
-2 -2 -2
```

Case 1 mein table ki rows (2, 0) aur (1, 1) hain. Ek pair dono mein saath hai aur do dono mein alag: 6 mein se 3. Row ke maximum 2 aur 1 se purity 3/4 banti hai.

## Samasya samjho

- Labels naam hain. Groups ke naam badalne se koi score nahi badalna chahiye.
- Purity symmetric nahi hai: dono inputs ki jagah badlo to wo badal sakti hai.
- NMI mein log base se farq nahi padta, kyunki wo division mein kat jaata hai.

> **Note:** Purity ko dhokha diya ja sakta hai. Har shopper ko akele group mein daal do to wo 1 ho jaati hai. Rand index aur NMI dono ye pakad lete hain.

## Hal tak pahuncho

### Example 1: paanch shoppers

Made (0, 0, 0, 1, 1), true (0, 0, 1, 1, 1). Table ki rows (2, 1) aur (0, 2) hain. Cells mein 1 + 1 = 2 pairs, rows mein 3 + 1 = 4, columns mein 1 + 3 = 4. Sehmat pairs: 10 + 4 - 4 - 4 = 6, isliye Rand index 0.6 hai. Purity 4/5 hai.

**Kyun ye example?** Yahan dono tareekon ke sizes barabar hain, phir bhi chaar pairs par sehmati nahi.

### Brute force

Saare pairs dekho, aur har group ke liye lists scan karo. 60,000 shoppers par ye 1.8 billion pairs hain, bahut zyada.

### Optimal

Labels ko 0, 1, 2, ... mein badlo, har shopper ko code `row * columns + column` do aur codes gino: yahi table hai. Saare pairs, minus row pairs, minus column pairs, plus cell pairs ka double hi sehmat pairs hain. Row ke maximum se purity milti hai. NMI ke liye sirf 0 se bade cells lo, taaki 0 ka log na aaye.

## Code likho

Input padho, `compare_groups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + r * c) hai aur extra space O(n + r * c) hai.

Aam galti: Sirf dono mein saath wale pairs ko poori sehmati maan lena. Jinhe dono alag rakhte hain wo pairs bhi gine jaate hain, aur aksar wahi zyada hote hain.

**Ek table bharo, phir har score us par ek chhota sum hai.**
