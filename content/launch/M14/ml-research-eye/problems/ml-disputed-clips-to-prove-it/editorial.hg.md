## Samasya

**Clips ki wo pehli ginti nikalo jiske liye exact paired test naye model ko kaafi baar behtar saabit karta hai.**

```text
Input                 Output
3                     6 1.00000000
1 0 0.05 0.9 10       12 0.61279297
0.5 0 0.05 0.55 40    12 0.55834575
0.8 0.2 0.05 0.5 40
```

Sirf jeet ho to test ko 6 mein se 6 chahiye, kyunki 5 mein se 5 fair coin ke saath bhi dono taraf milakar 0.0625 chance se ho jaata hai.

## Samasya samjho

- Jahan dono models sahi hain ya dono galat, wo clips test mein nahi aate.
- pvalue ek taraf ko double karta hai, isliye 0.05 mein naye model ki taraf ke liye 0.025 bachta hai.
- `-1` ke saath `cap` par power aati hai, jo batati hai ki tum kitne door ho.

> **Note:** 10 points ke gap wale do models ko 80 clips bhi lag sakte hain aur 400 bhi: gap ko jhagde wale clips ke hisse ke saamne dekhna hota hai.

## Hal tak pahuncho

### Example 1: alpha 0.1 par kuch jhagde wale clips

Chaar mein se chaar jeet ka pvalue 2/16 = 0.125, paanch mein se paanch ka 2/32 = 0.0625. Isliye alpha 0.1 par sabse chhota saboot 5 mein se 5 hai; 6 jhagde wale clips hon to 6 mein se 6 chahiye, kyunki 6 mein se 5 ka 2 * 7/64 = 0.22 hai.

**Kyun ye example?** Ek aur jhagde wala clip zaroori jeet ko badha sakta hai, isliye power gir sakti hai.

### Brute force

Har pair (b, c) ka chance clip by clip aage badhao. 8,000 clips par sirf ant mein 32 million pairs hain.

### Optimal

Har `d` ke liye sabse chhoti jeetne wali ginti aur us tak pahunchne ka chance rakho. `d - 1` se `d` par jaane mein ek binomial term judta hai, aur ginti wahi rehti hai ya ek badhti hai. Phir bina jhagde wale clip se shuru karke clips jodo: `new[d] = old[d] (1 - r) + old[d - 1] r`, jahan `r = p + q`. Jeetne ke chances ke saath dot product power hai; jo pehla `n` `want` tak pahunche wahan ruko.

## Code likho

Input padho, `clips_needed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(cap^2) simple array steps hai aur extra space O(cap) hai.

Aam galti: `n` ki range ko aadha karte jaana. Zaroori jeet whole numbers hain, isliye power chhote steps mein girti bhi hai, aur aadha karna pehle sahi `n` se aage ruk sakta hai.

**Paired tulna mein jhagde wali rows hi asli sample size hain.**
