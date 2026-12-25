## Samasya

**Date ke kram me aise judgments chuno jinka level kabhi na ghate, taaki taaqat sabse zyada ho.**

```text
Input       Output
4           53
1 5 1 10
2 1 2 12
3 2 10 -7
1 9 1 8
```

Judgments 1 aur 3 apne liye 10 aur −7 dete hain aur link 5 × 10, to 53.

## Samasya samjho

- Link me pehle wale ki authority aur baad wale ki lambai lagti hai.
- Line me akela ek judgment bhi ho sakta hai.
- Taaqat 2^31 se aage jaati hai, to 64-bit integers lo.

> **Note:** Sabse achchha pichhla judgment abhi wale ki lambai par nirbhar hai, to ek hi maximum rakhna kaafi nahi.

## Hal tak pahuncho

### Example 1: ek link ke do umeedwaar

Umeedwaar X ka total 100 aur authority 1 hai. Y ka total 40 aur authority 9 hai. Lambai 2 par links 102 aur 58 dete hain, to X jeetta hai. Lambai 20 par 120 aur 220, to Y jeetta hai.

**Kyun ye example?** Lambai ke saath jeetne wala badal jaata hai, theek jaise do seedhi lines kaat-ti hain.

### Brute force

Har pehle wale judgment ko, jiska level ooncha nahi, try karo. 34000 judgments me ye karib 580 million pairs hain, bahut slow.

### Optimal

`best[i] = w_i + max(0, max(best[j] + s_j × t_i))`, jahan `j < i` aur `a_j ≤ a_i`. Har `j` ek line hai. Dates par divide and conquer chalao: left half poora karo, dono halves ko level se sort karo, aur right judgment ka jawab nikaalne se pehle har wo left line Li Chao tree me daalo jiska level ooncha nahi. Tree ke andar koi shart nahi bachti, bas `t_i` par sabse oonchi line. Phir right half poora karo.

## Code likho

Input padho, `strongestLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-strongest-line-of-preced-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: sabse bade total wali pichhli line se hi aage badhna. Zyada authority wali kamzor line bahut zyada de sakti hai.

**Sorting ek shart ko daalne ke kram me badal deti hai, phir sirf lines ka maximum bachta hai.**
