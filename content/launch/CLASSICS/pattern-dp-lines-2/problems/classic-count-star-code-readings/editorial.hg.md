## Samasya

**Gino ki dhundhla number note kitni letter strings ho sakta hai.**

```text
Input   Output
1*20    18
```

Pair `20` ek hi letter ke roop me tay hai. `1*` wala hissa 18 readings deta hai, to poore note ki bhi 18 hain.

## Samasya samjho

- Code 1 ya 2 characters ka hota hai aur `0` se kabhi shuru nahi hota.
- `*` 1 se 9 tak ka ek digit hai.
- Digits aur cuts ka har alag chunav gina jaata hai, aur total `1000000007` se modulo hota hai.

> **Note:** `0` sirf `10` ya `20` ke doosre digit ke roop me padha ja sakta hai.

## Hal tak pahuncho

### Example 1: chhe ke aage ek star

`2*6` lo. `2` ke baad 1 reading hai. `*` ke baad 9 singles guna 1, plus 6 pair codes guna 1, yaani 15. Akela `6` 1 × 15 deta hai. Pair `*6` `16` ya `26` ho sakta hai, to 2 × 1. Total 17.

**Kyun ye example?** Chhe se pehle star ke do chunav hain, jabki saat se pehle sirf ek, isliye pair counts dhyan se nikalne padte hain.

### Brute force

Note ko har tareeke se ek ya do characters ke tukdon me kaato aur choices guna karo. Length n ke note ke karib 1.6^n cuts hote hain, 100000 ke liye bahut zyada.

### Optimal

Aakhri code ek character ka hai ya do ka. To `count[i] = singles(i) × count[i-1] + doubles(i-1, i) × count[i-2]`. `singles` aur `doubles` kuch simple cases se nikalo, sirf do counts rakho, aur har step ke baad prime se modulo lo.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-count-star-code-readin-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `**` ke liye 16 codes lena. Doosra star `0` nahi ho sakta, isliye sirf 15 bachte hain.

**Jab aakhri tukda chhota ho, to kuch rolling counts kaafi hain.**
