## Samasya

**Bikri se sabse achhi line kheencho jisme purane din kam gine jaayein, aur usse kal ka number padho.**

```text
Input      Output
2          17.897436 1.435897 1.467599
3 3        40.000000 0.000000 0.000000
1 4 7
10 10 17
1 5
12
40
```

Shuru ka flat hissa line ko neeche kheenchta hai, par aakhri din baaki do se bhi zyada gina jaata hai, isliye slope 1.436 hai, plain fit ka 1.167 nahi.

## Samasya samjho

- Umar dinon mein gini jaati hai, isliye band din purani rows ko kamzor karte hain.
- Sirf hisson ka ratio maayne rakhta hai; sabko 3 se guna karne se kuch nahi badalta.
- Chook mein wahi hisse lagte hain jo line mein.

> **Note:** Chhota half-life mod ko jaldi pakadta hai par har ajeeb din par uchhalta hai. Lamba wala shaant hai par der karta hai.

## Hal tak pahuncho

### Example 1: do din ek oonchai par, phir uchhaal

Din 1, 2, 3, sales 4, 4, 8 aur hisse 1, 1, 2 (koi bhi scale). Mean din 9/4, mean sale 6. Gap products ka jod 2.5 + 0.5 + 3 = 6, gap squares ka 25/16 + 1/16 + 18/16 = 2.75. Slope 2.18 hai, aur din 4 ko 6 + 2.18 × 1.75 = 9.82 milta hai.

**Kyun ye example?** Numbers itne chhote hain ki kaagaz par check ho jaate hain.

### Brute force

Exact fractions koi digit nahi khote, par 40,000 rows par numbers lambe aur dheeme ho jaate hain.

### Optimal

Din aaj se gino, taaki aaj 0 aur kal 1 ho. Hisson ko unke sum se divide karo. Phir means, slope aur chook saari rows par kuch dot products hi hain.

## Code likho

Input padho, `tomorrow_sale` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Row ke dono taraf ko hisse se guna karke plain fit chalana. Square hisse ko do baar gin leta hai; wahan hisse ka square root sahi hai.

**Hissa sirf "average" ka matlab badalta hai, line ka baaki kaam wahi rehta hai.**
