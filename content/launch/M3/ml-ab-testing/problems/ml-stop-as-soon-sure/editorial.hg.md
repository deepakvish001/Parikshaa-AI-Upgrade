## Samasya

**Har trial ke liye wo pehla visitor dhoondo jiske baad dono rates mein se ek kaafi saaf ho.**

```text
Input             Output
1                 new 5 3.195159298
3 0.05 0.2        old 4 -1.880014517
0.2 0.5 1101110   open 4 0.892574205
0.2 0.5 0000
0.2 0.5 0101
```

Har order $\log 2.5 = 0.916$ jodta hai aur har doosra visitor $\log 0.625 = -0.470$. Chaar orders aur ek miss se 3.195 banta hai, limit 2.773 se upar.

## Samasya samjho

- Dono limits mirror image nahi hain, jab tak `alpha` aur `beta` barabar na hon.
- `q`, `p` se neeche ho sakta hai; formulas wahi rehte hain.
- `-1` koi visitor nahi hai, na haan na na.

> **Note:** Ye limits har visitor ke baad dekhne ke liye bani hain. Fixed size wala aam test aisa nahi hai, use roz dekhne se wo toot jaata hai.

## Hal tak pahuncho

### Example 1: rate 0.1 ya 0.3

`alpha` = `beta` = 0.1 se limits 2.197 aur -2.197 hain. Order 1.099 jodta hai, miss -0.251. Answers 1, 0, 1, 1 par score 1.099, 0.847, 1.946, 3.045 hai: verdict `new` visitor 4 ke saath aata hai.

**Kyun ye example?** Miss ki wajah se ek aur visitor lagta hai, isse dono tarah ke steps dikhte hain.

### Brute force

Trials aur visitors par loop chalao aur limit par ruko. Sahi hai, par hazaaron lambe trials ke liye Python mein dheema.

### Optimal

Product ka log ek sum hai, isliye har answer ek fixed step hai. Har trial ko uske do steps `(E, 1)` shape mein do, `-1` ke liye 0 bharo, aur rows ke saath running totals lo. Band ke bahar wali jagah mark karo; `argmax` pehla mark dhoondta hai. Bina mark wali row ke liye bhi wo 0 deta hai, isliye wahan asli lambai use karo.

## Code likho

Input padho, `first_sure` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(E T) hai aur extra space O(E T) hai.

Aam galti: Pehle upar wali limit dhoondna. Jo trial neeche se bahar gir gaya wo khatam ho chuka, chahe baad mein chadhta.

**Saboot ko steps mein badlo, phir sirf pehli crossing padho.**
