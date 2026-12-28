## Samasya

**Naapo ki roz dekhne se jhootha alarm kitni baar aata hai, aur wo ek line dhoondo jo ise chaahe hue hisse ke neeche rakhe.**

```text
Input         Output
1             0.500000000 0.250000000 2.250000000
4 2 1.96 25
1 3
2.5 -1.5
0.4 0.6
-1.0 -3.5
1.2 1.0
```

Run 1 shaam 1 par 1.96 paar karta hai aur phir 0.5 par shaant ho jaata hai. Sirf aakhri shaam dekho to wo alarm nahi dikhta, roz dekho to dikhta hai.

## Samasya samjho

- `var` shaamon ka hai aur saare runs ke liye wahi hai.
- Alarm ke liye value line se upar honi chahiye, line par nahi.
- Hissa 1 kabhi hissa 2 se chhota nahi ho sakta.

> **Note:** Do hafte roz 1.96 par dekho to jis test mein 5 percent jhoothe alarm hone the, usme 20 percent se zyada hote hain.

## Hal tak pahuncho

### Example 1: teen runs, do shaamein

Variances 1 aur 3, gains (2, 0), (1, 4), (-3, 1). z values (2, 1), (1, 2.5), (-3, -1) hain. Line 1.96 par teeno runs kabhi na kabhi alarm dete hain aur aakhri shaam ek. 34 percent par ek run upar reh sakta hai; maxima 3, 2.5 aur 2 hain, isliye safe line 2.5 hai.

**Kyun ye example?** Har run ki sabse badi value alag shaam ya alag taraf hai.

### Brute force

Har aayi hui value ko line maano aur upar wale runs gino. 60,000 values aur 5,000 runs par ye bahut dheema hai.

### Optimal

Gains aur variances ke running totals se z ki poori table milti hai. Run kahin alarm tabhi deta hai jab uska sabse bada $|z|$ line se upar ho, isliye har run ka ek number kaafi hai. $k$ runs ki ijazat do, R ka `percent` neeche round karke, aur maxima ghatte kram mein lagao. Index $k$ wali value sabse chhoti line hai jiske upar zyada se zyada $k$ maxima hain.

## Code likho

Input padho, `peeking_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R D + R log R) hai aur extra space O(R D) hai.

Aam galti: Bana banaya quantile use karna. Wo do runs ko milata hai, aur jis run ko chup rehna tha wo line ke upar reh jaata hai.

**Sabse badi nazar ko parkho, har nazar ko akele nahi.**
