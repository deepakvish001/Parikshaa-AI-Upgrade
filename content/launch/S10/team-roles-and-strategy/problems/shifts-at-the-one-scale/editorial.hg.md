## Samasya

**Lots ko kam se kam k lots wali shifts me baanto, har shift ek member ko do, aur handover samet total time sabse kam rakho.**

```text
Input   Output
3 2 1   9
2 2 5
9 9 4
5 5 5
```

3 lots aur k = 2 me sirf ek shift ki jagah hai, isliye teeno rows ke sum compare karte hain.

## Samasya samjho

- Shift ek hi member ke lagataar lots hain.
- Handover sirf do alag members ke beech lagta hai.
- Har shift me, aakhri me bhi, k ya zyada lots hote hain.

> **Note:** Ek hi member ki do saath wali shifts asal me ek lambi shift hai.

## Hal tak pahuncho

### Example 1: ulti takat wale do member

k = 2, h = 1 aur 4 lots lo. Member 1 ko 1, 1, 6, 6 aur member 2 ko 6, 6, 1, 1 minute lagte hain. Teesre member ko har lot par 9. Member 1 lots 1-2 (2 minute) leta hai, handover 1, member 2 lots 3-4 (2 minute). Total 5 hai.

**Kyun ye example?** Akela member 14 leta, to handover saaf faayde ka hai.

### Brute force

Har end aur member ke liye aakhri shift ka har start try karo. Ye karib 3 · n^2 / 2, yaani 10^9 se zyada steps hain.

### Optimal

`end[p][i]` pehle `i` lots ka best time hai jab aakhri shift member `p` ki hai aur usme kam se kam `k` lots hain. `k` se lambi shift `end[p][i-1] + t[p][i]` hai. Theek `k` lots wali shift prefix sum se block ka sum hai, plus `h` aur `p` se alag `q` ka best `end[q][i-k]`, ya `i = k` par pehle kuch nahi.

## Code likho

Input padho, `cheapestShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shifts-at-the-one-scale-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: lots ko theek `k` ke blocks me kaat dena. Shift lambi ho sakti hai, aur chhoti poonch allowed nahi.

**Minimum run length do chaalon se sambhalti hai: ek se badhao, ya theek k kood jao.**
