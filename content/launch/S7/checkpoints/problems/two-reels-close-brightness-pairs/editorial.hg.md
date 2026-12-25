## Samasya

**Do reels ke frames ko bina cross kiye jodo taaki total score sabse bada ho.**

```text
Input         Output
4 3 2         6
10 20 30 40
11 29 41
```

d barabar 2 par 10, 11 se 2 points, 30, 29 se 2 points aur 40, 41 se 2 points deta hai.

## Samasya samjho

- Jodiyan dono reels ka order rakhti hain.
- Frame zyada se zyada ek baar use hota hai.
- Paas wali jodi zyada keemti hai.

> **Note:** Sabse zyada jodiyan hamesha best nahi, kyunki ek paas wali jodi do dheeli jodiyon se zyada de sakti hai.

## Hal tak pahuncho

### Example 1: do frames ke do reels

d barabar 3, reel A 4, 8 aur reel B 6, 8 lo. Pehle 4 ko 6 se jodo to 2, phir 8-8 se 4, total 6. Sirf 8 ko 8 se jodne par 4 hi milte.

**Kyun ye example?** Jab cross na hon to do jodiyan ek perfect jodi se behtar ho sakti hain.

### Brute force

Har step par ya kisi reel ka frame chhodo ya dono jodo, aur sab try karo. Ye exponential badhta hai.

### Optimal

best(i, j) A ke pehle i aur B ke pehle j frames ka best score hai. Aakhri frames teen tarah se: A wala chhodo, B wala chhodo, ya paas hon to jodo aur best(i-1, j-1) me score jodo. Table row-dar-row bharo. Sirf pichhli row chahiye, aur diagonal ke liye ek extra variable.

## Code likho

Input padho, `bestMatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-reels-close-brightness-pai-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: diagonal ke liye current row padhna, jisse ek frame do baar jud jaata hai.

**Do lists ki order wali jodi, do prefixes par table hai.**
