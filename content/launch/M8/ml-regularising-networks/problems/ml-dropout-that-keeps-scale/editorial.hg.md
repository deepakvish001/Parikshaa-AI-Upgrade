## Samasya

**Jin entries ka draw rate se kam hai unhe band karo, training mein baaki ko rescale karo, aur evaluation mein kuch mat chhedo.**

```text
Input                  Output
1                      2.50000000 0.00000000 -1.25000000
2 3 0.20               10.00000000 0.50000000 0.00000000
2.00 4.00 -1.00        2.00000000 4.00000000 -1.00000000
8.00 0.40 3.00         8.00000000 0.40000000 3.00000000
0.5000 0.1000 0.2000
0.9000 0.7000 0.0500
```

Do draws 0.2 se kam hain, isliye 4 aur 3 ki jagah 0 aata hai. Baaki chaar 0.8 se divide hote hain. Output ka doosra aadha hissa `x` hi hai.

## Samasya samjho

- Har entry ka apna draw hai; row aur column se farq nahi padta.
- Draw rate ke barabar ho to entry bachti hai.
- Wahi `x` evaluation mein phir kaam aata hai, isliye use nuksaan nahi hona chahiye.

> **Note:** Rescaling training mein hi hoti hai, taaki taiyaar model ko use karte samay kuch badalna na pade.

## Hal tak pahuncho

### Example 1: chaar lamp

Entries 3, 6, 9, 12, rate 0.25 aur draws 0.3, 0.1, 0.25, 0.8. Sirf 6 band hota hai. Baaki 0.75 se divide hote hain: 4, 0, 12, 16.

**Kyun ye example?** Isme ek draw theek rate par hai, aur comparison ka sign wahin farq daalta hai.

### Brute force

Do loops se har entry par jao, draw compare karo aur naya number likho. 20,000 entries par ye tez hai, par asli layer mein lakhon hoti hain.

### Optimal

Entry 1 minus rate ke chance se bachti hai. Rescale na karein to uska average `x` ke utne hi hisse par gir jaata hai. Usi hisse se divide karne par average wapas `x` ho jaata hai. Code mein `draws` ko rate se ek baar compare karo, jahan haan ho wahan divide kiya hua array lo aur jahan nahi wahan 0. Evaluation ek copy lautata hai.

## Code likho

Input padho, `drop_and_rescale` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Zeros ko `x` mein hi likh dena. Phir agla call bigde hue numbers se shuru hota hai.

**Training mein drop aur rescale, evaluation mein kuch nahi.**
