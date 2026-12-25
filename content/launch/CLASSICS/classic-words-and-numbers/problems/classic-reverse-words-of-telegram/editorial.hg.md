## Samasya

**Line ke words ulte kram me, ek ek space ke saath print karo.**

```text
Input               Output
meet   at gate  5   5 gate at meet
```

Words `meet`, `at`, `gate`, `5` hain. Ulte karne par `5 gate at meet`. Extra spaces gayab ho jaate hain.

## Samasya samjho

- Word matlab bina space wale characters ka lagataar hissa, digits bhi.
- Spaces kahin bhi aur kitne bhi ho sakte hain.
- Word ke andar ke letters ulte nahi hote.

> **Note:** Mushkil hissa spaces hain, ulatna nahi.

## Hal tak pahuncho

### Example 1: dono sire par spaces wali line

`  red  fox ` lo. Right se ek space skip, `fox` lo, do spaces skip, `red` lo, shuru ke do spaces skip. Answer `fox red`.

**Kyun ye example?** Isme dono sire par spaces hain aur do saath bhi, to har skip zaroori hai.

### Brute force

Har poore word ko answer ke aage lagao. Har baar poora answer copy hota hai, to chhote words ke liye O(n^2).

### Optimal

Line ke end par ek index rakho. Left ki taraf spaces skip karo, phir word ki shuruaat tak jao aur word answer me jodo. Index 0 par pahunche to ruko. Har character ek baar dekha jaata hai.

## Code likho

Input padho, `reverseWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-reverse-words-of-teleg-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har single space par split karke khaali tukde rakh lena, ya position 0 se shuru hone wala word bhool jaana.

**Spaces skip karo, word lo, dohrao.**
