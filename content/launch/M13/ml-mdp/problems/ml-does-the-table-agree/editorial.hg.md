## Samasya

**Har square ki likhi keemat aur plan ke ek move aage dikhti keemat ke beech ka sabse bada farq nikaalo.**

```text
Input                  Output
1                      1 1.000000 2.000000 0
3 2 0.5000 0.1000
0 1 0
4.0000 6.0000 0.0000
0.0000 1.0000 0.0000
1.0000 0.0000 0.0000
0.0000 0.0000 1.0000
0.5000 0.0000 0.5000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
1 0
3 6
0 0
```

Square 1 par 6 likha hai, par uska plan wala move 6 points deta hai aur aadhi baar square 0 par le jaata hai, isliye 7 banta hai.

## Samasya samjho

- Har square par sirf plan wala move maayne rakhta hai, chahe doosra move behtar ho.
- Gap ka koi sign nahi: zyada likhna aur kam likhna dono galat hain.
- Faisla gap par hai, bound par nahi.

> **Note:** Gap wo hai jo dikhta hai, bound wo hai jiska darr hai. `gamma` 0.99 ho to 0.01 ke gap par bhi 1 tak ki galti ho sakti hai.

## Hal tak pahuncho

### Example 1: khud par laut aane wala square

Move 1 point deta hai aur usi square par lautta hai, `gamma` 0.9. Table 9 kehti hai. Ek move aage: 1 + 0.9 × 9 = 9.1, to gap 0.1 hai aur bound 0.1 / 0.1 = 1. Sachchi keemat 1 / 0.1 = 10 hai, theek 1 door.

**Kyun ye example?** Yahan galti bound ke barabar hai, isliye isse chhote bound ka vaada nahi ho sakta.

### Brute force

Squares par loop chalao aur discounted keematein ek ek karke jodo. Sahi hai, bas Python mein dheema.

### Optimal

`P` aur `R` ko square numbers aur plan se ek saath index karo: har square ki ek row mil jaati hai. Ek matrix product un sab se aage dekh leta hai. `V` se absolute farq aur uska maximum lo. Square ke liye maximum ke bilkul paas wale saare gaps rakho aur pehla lo.

## Code likho

Input padho, `check_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * S) hai aur extra space O(S * S) hai.

Aam galti: `P[:, plan]` likhna. Ye har square ke liye saare plan wale moves le leta hai aur table mein ek axis zyada aa jaata hai.

**Sachchi table ek step aage dekhne par nahi badalti; sabse bada badlaav batata hai ki wo kitni galat ho sakti hai.**
