## Samasya

**Loss ko call karke uska har slope naapo, aur jo claimed slopes mel na khaayein unka naam batao.**

```text
Input             Output
1                 0.000000 0.500000
1 2 0 0.01 0.01   1 1
1 1
4 4
1
1 2
```

Loss (x1 + 2·x2 − 1) ka square hai. (1, 1) par uske slopes 4 aur 8 hain, aur doosra claim 4 kehta hai.

## Samasya samjho

- Dono calls ke beech point ka sirf ek number hilta hai.
- Error bade slope ka hissa hai, isliye bade aur chhote slopes ek tarah se jaanche jaate hain.
- `tol` ke barabar error phir bhi pass hai.

> **Note:** Naapa hua slope bhi bilkul sahi nahi hota; h bada ho to wo asli se hat jaata hai.

## Hal tak pahuncho

### Example 1: bahut alag size ke slopes

Claims 200 aur 0.02 hain, naape hue 200.1 aur 0.04. Seedhe farq 0.1 aur 0.02 hain, to pehla zyada kharab lagta hai. Relative errors 0.0005 aur 0.5 hain: galat doosra hai.

**Kyun ye example?** Yahan seedha farq galat coordinate ka naam leta.

### Brute force

Is jaane hue loss ke liye naapa slope kaagaz par likha ja sakta hai. Wo ek hi loss par chalta hai; checker ko har loss par chalna chahiye.

### Optimal

Point ki float copy banao. Har coordinate ki value yaad rakho, use value plus h karo, call karo, value minus h karo, call karo, aur value wapas rakho. Ye 2d calls hain. Phir farq ko dono slopes aur 0.001 mein se sabse bade se divide karo. Floor ki wajah se do zero 0 / 0 nahi dete.

## Code likho

Input padho, `inspect_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) calls of the loss hai aur extra space O(d) hai.

Aam galti: Integer array ko waise hi copy karna. Tab 2 + 0.01 wahan 2 ban jaata hai, aur har naapa hua slope galat hota hai.

**Har coordinate par do calls, floor wala relative error, aur caller ke point ko kabhi mat chhedo.**
