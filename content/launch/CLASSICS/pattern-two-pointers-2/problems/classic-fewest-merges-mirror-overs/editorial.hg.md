## Samasya

**Kam se kam padosi merges batao jisse row dono taraf se same padhi jaaye.**

```text
Input         Output
6             2
5 2 3 1 4 5
```

Sire 5 aur 5 match hote hain. Phir 2, 4 se chhota hai, to wo 3 ko jodkar 5 banta hai. Ab 4, 5 se chhota hai, to 1 ko jodkar 5 banta hai. Do merges.

## Samasya samjho

- Merge hamesha do padosiyon ko badalta hai, isliye result ka har block original blocks ka ek lagataar tukda hai.
- Saari values positive hain, to block sirf badhta hai.
- Jawab zyada se zyada `n - 1` hai, jab sab ek block ban jaaye.

> **Note:** Kam merges ka matlab hai final row me zyada blocks bachna.

## Hal tak pahuncho

### Example 1: ek chhoti row jiske andar ke sire alag hain

`4, 1, 2, 3, 4` lo. Dono sire 4 hain, to match karo. Andar `1, 2, 3` hain: 1, 3 se chhota hai, to 1 aur 2 ko merge karke 3 banao. Ab 3 aur 3 match karte hain. Kul ek merge.

**Kyun ye example?** Isme dono chaalein dikhti hain: barabar sire match karna aur chhote side ko badhana.

### Brute force

Row ko padosi groups me kaatne ka har tareeka try karo aur dekho ki jod palindrome bante hain ya nahi. `2^(n-1)` cuts hote hain, to sirf bahut chhoti rows chalti hain.

### Optimal

Har sire par ek jod rakho. Left jod chhota ho to wo block final nahi ho sakta, kyunki saamne ka block kam se kam right jod hai aur values sirf badhti hain. To agla block usme merge karo. Right par bhi yahi karo. Jod barabar hon to wo jodi poori hui, to dono pointers andar le jao aur naye jod shuru karo. Har step par ek pointer chalta hai, to O(n).

## Code likho

Input padho, `fewestMerges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fewest-merges-mirror-o-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: jod ko 32-bit integer ya float me rakhna.

**Positive numbers me chhote sire ko hamesha pehle badhna padta hai.**
