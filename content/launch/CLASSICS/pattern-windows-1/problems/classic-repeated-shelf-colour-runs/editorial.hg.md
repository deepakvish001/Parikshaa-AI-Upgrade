## Samasya

**`k` letters wale har us run ko list karo jo do ya zyada jagahon se shuru hota hai, pehli baar dikhne ke kram me.**

```text
Input     Output
7 3       1
RGBRGBY   RGB
```

Length 3 ke paanch runs hain RGB, GBR, BRG, RGB aur GBY. Sirf RGB do baar hai.

## Samasya samjho

- Run yaani `s` ke `k` padosi letters ka block.
- Ek run ki do copies me kuch kitaabein common ho sakti hain.
- Har repeated run ek hi baar print hota hai, chahe wo kitni bhi baar aaye.

> **Note:** List ka kram pehli copies ka kram hai. Ye wo kram nahi jisme doosri copies milti hain.

## Hal tak pahuncho

### Example 1: aisi copies jinme kitaabein common hain

`s = GGGB` aur `k = 2` lo. Runs hain GG, GG aur GB. GG jagah 0 aur jagah 1 se shuru hota hai, to wo repeated hai, chahe dono copies me ek kitaab common ho. List me sirf GG hai.

**Kyun ye example?** Bahut log overlap wali copies chhod dete hain aur aise jawab kho dete hain.

### Brute force

Har shuruaati jagah ke run ko baaki har run se milao. 100000 kitaabon par ye karib 5 billion comparisons hain, bahut slow.

### Optimal

Ek letter ke chaar options hain, to use 2 bits chahiye. Phir `k` letters ka run `4^k` se chhota ek number hai. Window right khisakti hai to number ko 2 bits left shift karo, naya letter jodo aur purana letter mask se kaat do. Har number ko array me gino aur yaad rakho ki naye number kis kram me aaye. Aakhir me 2 ya zyada ginti wale number usi kram me lo aur unka text `s` se kaat lo.

## Code likho

Input padho, `repeatedRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-repeated-shelf-colour-run]]

Time complexity O(n) hai aur extra space O(4^k) hai.

Aam galti: run ko list me tab daalna jab uski doosri copy dikhe. Tab list ka kram galat ho jaata hai.

**Chhota alphabet fixed window ko ek integer bana deta hai jise O(1) me update kar sakte ho.**
