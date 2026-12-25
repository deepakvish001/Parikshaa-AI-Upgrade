## Samasya

**Har token ko locker number aur letters ke beech badlo.**

```text
Input   Output
2       AZ
52      55
BC
```

52 se `AZ` banta hai aur `BC` se 2 * 26 + 3 = 55.

## Samasya samjho

- `A` 1 hai aur `Z` 26, to zero nahi hai.
- Digit se shuru hone wala token number hai.
- Numbers 10^12 tak hain, to 32 bits kaafi nahi.

> **Note:** Asli jaal gayab zero hai: 26 ka multiple `Z` par khatam hota hai.

## Hal tak pahuncho

### Example 1: number 702

702 lo. 1 ghatao: 701 % 26 = 25, yani `Z`, aur 701 / 26 = 26. 1 ghatao: 25 % 26 = 25, `Z`, aur kuch nahi bacha. Naam `ZZ` hai.

**Kyun ye example?** 702 aakhri do-letter naam hai, to dono steps 26 ke multiple wale case par lagte hain.

### Brute force

Pehle saare chhote naam skip karo, phir baaki ko fixed letters wale aam number ki tarah likho. Chalta hai par do loops sahi karne padte hain.

### Optimal

Har step me number 1 ghatao, 26 ka remainder aakhri letter hai, aur 26 se divide karo. Padhna ulta hai: 26 se guna karo aur letter ki value 1 se 26 jodo.

## Code likho

Input padho, `convert` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-locker-column-l-run]]

Time complexity O(length) per token hai aur extra space O(length) hai.

Aam galti: pehle 1 ghataye bina remainder lena, ya value 32-bit integer me rakhna.

**Digits 1 se shuru hon to har remainder se pehle 1 ghatao.**
