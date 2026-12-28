## Samasya

**Kharab photo, share aur noise, saaf photo ya velocity mein se ek diya ho, to baaki do nikaalo.**

```text
Input    Output
1        1.000000 -1.000000
2 2      2.000000 0.000000
0 0.36   -1.000000 -0.600000
1 -1     0.000000 1.000000
2 -0.8   1.000000 3.000000
1 0.64   -0.600000 -1.000000
1 3
0.8 3
```

Photo 1 ke weights 0.6 aur 0.8 hain. 2 mein se noise ka hissa 0.8 hatao to 1.2 bachta hai, aur 1.2 / 0.6 saaf value 2 hai.

## Samasya samjho

- Har photo ka apna share aur apna kind hai.
- Jo kind diya gaya wo bina badle wapas aata hai.
- Siron par anjaan photo ya noise rule se 0 hai, aur velocity usi se nikalti hai.

> **Note:** Isi wajah se kuch models velocity seekhte hain: use har share par wapas badla ja sakta hai, 0 par bhi.

## Hal tak pahuncho

### Example 1: velocity di hui hai

Share 0.36, x 2 hai aur velocity -1. Clean: 0.6 * 2 - 0.8 * (-1) = 2. Noise: 0.8 * 2 + 0.6 * (-1) = 1. Jaanch: 0.6 * 2 + 0.8 * 1 = 2, jo x hai.

**Kyun ye example?** Ye sample 1 ka pehla pixel hai, doosri taraf se dekha hua, isliye wahi teen numbers aane chahiye.

### Brute force

Har kind ke liye `if` ke saath ek ek number lena sahi hai, par asli photos ke liye Python mein dheema hai.

### Optimal

Share aur kind ko column shape do. $a x - b v$ mein noise ke hisse kat jaate hain aur $a \cdot a + b \cdot b = 1$ se saaf photo bachti hai; $b x + a v$ se usi tarah noise bachta hai. Baaki do kinds mein `a` ya `b` se divide karo, aur jahan rule lagta hai wahan uski jagah 1 rakho.

## Code likho

Input padho, `all_three` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N D) hai aur extra space O(N D) hai.

Aam galti: Fraction ke neeche chhota sa floor rakh dena. Crash chhup jaata hai aur hazaaron wale numbers wapas aate hain.

**Do equations aur do unknown: sirf siron par kuch kho sakta hai.**
