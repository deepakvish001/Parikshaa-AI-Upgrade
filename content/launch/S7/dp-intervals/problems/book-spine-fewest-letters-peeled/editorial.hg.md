## Samasya

**Sabse kam letters hataao taaki baaki dono taraf ek jaisa padhe.**

```text
Input   Output
roro    1
```

`roro` me pehla aur aakhri letter `r` aur `o` hain, to ek ko jaana padega. Aakhri `o` hataane par `ror` bachta hai, jo mirrored hai. Isliye jawab 1 hai.

## Samasya samjho

- Jo letters rehte hain wo apne kram me rehte hain.
- Purani row me unka paas paas hona zaroori nahi.
- Akela letter hamesha mirrored hai.

> **Note:** Na kuch jod sakte, na khiska sakte, isliye alag alag letters wali row me sirf ek bachta hai.

## Hal tak pahuncho

### Example 1: jahan upar wala letter utaarna galat hai

`cabbad` lo. Sire `c` aur `d` hain. Dono ko ek ek karke utaaro aur `abba` bachta hai, to 2 kaafi hain. Agar har baar sire alag hone par sirf upar se utaarte, to achha `abba` jodi dar jodi kho dete.

**Kyun ye example?** Isse dikhta hai ki sire alag hon to dono taraf aazmaani padti hai.

### Brute force

Kaun se letters rahenge ye 2 ki power n tareekon se chuno aur sabse lamba mirrored chunav rakho. 2000 letters par ye khatam nahi hoga.

### Optimal

Maano `cost(i, j)` hisse `i` se `j` tak ka jawab hai. Sire ke letters barabar hain to dono reh sakte hain aur jawab andar wale ka hai. Alag hain to dono me se ek sira utaarna hoga: do chhote hisson me se chhote me 1 jodo. `i` ko neeche se upar aur `j` ko right taraf bharo, ek row aur andar ki ek saved value ke saath.

## Code likho

Input padho, `fewestPeeled` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:book-spine-fewest-letters-peel-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: letters alag hone par har baar ek hi taraf se utaarna.

**Jab do sire na milein, dono raaste dekho aur table ko nateeje yaad rakhne do.**
