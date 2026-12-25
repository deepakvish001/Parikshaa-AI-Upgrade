## Samasya

**`0..n-1` ki permutation me sabse bade loop `i → a[i]` ka size nikaalo.**

```text
Input         Output
6             3
2 5 4 1 0 3
```

Bed 0 se 2, phir 4, phir wapas 0. Bed 1 se 5, phir 3, phir wapas 1. Dono loops ka size 3 hai.

## Samasya samjho

- `a[i]` bed `i` ke baad wala bed hai.
- Saare `a[i]` alag hain, to har bed se pehle theek ek bed aata hai.
- Isliye har walk apne start par lautta hai, aur do loops koi bed share nahi karte.

> **Note:** Loops kabhi bed share nahi karte, isliye har bed ko ek baar visit karna poore jawab ke liye kaafi hai.

## Hal tak pahuncho

### Example 1: ek fixed bed aur do loops

`a = [3, 1, 4, 0, 5, 2]` lo. Bed 0 se 0 aur 3 visit hote hain, size 2. Bed 1 khud par point karta hai, size 1. Bed 2 se 2, 4 aur 5 visit hote hain, size 3. Beds 3, 4 aur 5 pehle se marked hain. Jawab 3 hai.

**Kyun ye example?** Sabse bada loop der se milta hai, aur usme bed 0 nahi hai.

### Brute force

Har bed se shuru karke wapas aane tak chalo. Agar saare 100000 beds ek loop me hain to 10 billion steps, bahut slow.

### Optimal

Har bed ke liye ek mark rakho. Har start se, jab tak current bed unmarked hai, `a` follow karo, mark karo aur gino. Marked start ka count 0 aata hai, to uska kharcha lagbhag kuch nahi. Sabse bada count rakho. Har bed theek ek baar mark hota hai, isliye total kaam linear hai.

## Code likho

Input padho, `largestLoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hospital-bed-loop-larg-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf bed 0 wala loop check karna, ya sabse bade ke bajaay aakhri loop ka size rakhna.

**Permutation alag-alag loops ka set hai; har loop ko ek hi baar chalo.**
