## Samasya

**Tree ki dukaanon par sends aur takes chuno, taaki har dukaan ko sabse kam kharche me apni wanted ginti mile.**

```text
Input       Output
5           11
1 2 2 3
1 3 1 1 2
0 1 0 3 4
1 4 3 1 2
```

Dukaan 1 kuch na kare to surplus se counts 0, -1, -2, -3, -4 aate hain. Unhe 2 se shift karo, to kharcha 2 + 4 + 0 + 1 + 4 = 11 hai.

## Samasya samjho

- Moves ka kram matter nahi karta. Sirf `f(v)`, sends minus takes, karta hai.
- Kanchon ka total kabhi nahi badalta. To alag sums ka matlab `-1` hai.
- Agar har dukaan ek baar bheje, to kuch nahi badalta.

> **Note:** Beech me kanche udhaar ho sakte hain, to koi kram kabhi rukta nahi.

## Hal tak pahuncho

### Example 1: teen dukaanon ki line

Dukaan 1, 2, 3 ek line me hain aur unke paas 0, 0, 1 kanche hain; wo ek kancha dukaan 1 ko chahiye. Har link ke neeche surplus 1 hai. To `f` 0, 1, 2 hai. 1 se shift karo to -1, 0, 1: dukaan 1 ek baar leti hai aur dukaan 3 ek baar bhejti hai.

**Kyun ye example?** Ek dukaan kuch nahi karti, jabki teeno counts alag the. Ye shift ka kaam hai.

### Brute force

Counts ki saari lists par search karo. Lists ki ginti bina limit badhti hai, to ye sirf kuch dukaanon par chalta hai.

### Optimal

`v` se parent ke link par `f(v) - f(parent)` kanche upar jaate hain. Ye `v` ke subtree ka surplus hona chahiye. Ek pass upar surplus deta hai, ek pass neeche `f` deta hai, `f(1) = 0` ke saath. Saare solutions `f` minus ek constant hain. `cost * |f - constant|` ka sum weighted median par sabse chhota hota hai.

## Code likho

Input padho, `cheapestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:marble-shops-send-or-take-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dukaan 1 ko zero moves par chhod dena, ya costs bhoolkar seedha median lena.

**Jab state ek constant tak tay ho, to constant median chunta hai.**
