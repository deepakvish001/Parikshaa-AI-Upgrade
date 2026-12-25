## Samasya

**1 se N tak ke wo numbers gino jo screen khaali chhodte hain.**

```text
Input   Output
57      5
```

Pehle sample me sirf barabar digits wale do-digit codes screen khaali karte hain. 57 tak aise paanch hain.

## Samasya samjho

- Screen ek stack jaisi hai: barabar digit pop karta hai, koi aur digit jud jaata hai.
- Blank code me digits hamesha even hote hain.
- `N` se chhote codes bhi 1 se 9 se hi shuru hone chahiye.

> **Note:** Screen par kya likha hai isse endings ki ginti nahi badalti, sirf length se badalti hai: theek ek digit mitata hai, wo jo bhi ho.

## Hal tak pahuncho

### Example 1: 0 digit wali screen par do azaad digits

Khaali screen par pehla digit 10 me se koi bhi, phir sirf wahi digit use mitata hai: 10 endings. Screen par 2 digits hon to do azaad digits ko dono mitaane hain: 1 ending.

**Kyun ye example?** Ye us table ki pehli values hain jo method banata hai.

### Brute force

N tak har number type karke screen dekho. N me hazaaron digits hon to ye namumkin hai.

### Optimal

`f[r][h]` = `r` azaad digits se `h` digit wali screen khaali karne ke tareeke. `f[r][0] = 10·f[r-1][1]`, warna `f[r][h] = f[r-1][h-1] + 9·f[r-1][h+1]`. `N` ke prefix ki asli screen rakho. Har jagah par har chhota digit ya to aakhri digit mitata hai ya judta hai. Chhote codes (pehla digit 1 se 9) jodo, aur `N` blank ho to use bhi.

## Code likho

Input padho, `blankCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:keypad-codes-that-end-blank-run]]

Time complexity O(D²), D is the number of digits hai aur extra space O(D) hai.

Aam galti: poori screen yaad rakhna, ya chhote code ko 0 se shuru hone dena.

**Jab saare letters ek jaisa behave karein, to sirf stack ki depth matter karti hai.**
