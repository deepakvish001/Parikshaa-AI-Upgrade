## Samasya

**Sabse upar wale stall se neeche wale step ke kisi stall tak ka sabse sasta raasta nikaalo.**

```text
Input     Output
4         15
5
3 4
9 8 1
6 2 7 5
```

5, 4, 1 aur 5 daam wale stall jude hue hain aur unka jod 15 hai. Koi aur raasta isse sasta nahi.

## Samasya samjho

- Stall `j` se sirf agle step ke stall `j` aur `j + 1` par ja sakte hain.
- Har visit kiye stall ka daam dena hai, upar wale ka bhi.
- Raasta neeche kahin bhi khatam ho sakta hai.

> **Note:** Abhi ka sasta stall aage mehenge stall majboori bana sakta hai, isliye step by step choose nahi kar sakte.

## Hal tak pahuncho

### Example 1: jaldbaazi wali choice ka jaal

Steps `1`, `2 3` aur `100 100 1` lo. Neeche se, beech ka step 2 + 100 = 102 aur 3 + 1 = 4 banta hai. Upar 1 + 4 = 5. Pehle 2 chunne par 103 lagte.

**Kyun ye example?** Isse dikhta hai ki sasta padosi galat ho sakta hai.

### Brute force

Har step par dono stall try karo. Raaste karib 2 ki power 399 hain, bahut zyada.

### Optimal

`best[j]` = stall `j` se neeche tak ka sabse sasta total. Sabse neeche wale step par ye daam hi hai. Upar ke har step ke liye `best[j] = price + min(best[j], best[j + 1])`. Left se right chalne par dono purani values zaroorat ke waqt maujood rehti hain, to ek array kaafi hai.

## Code likho

Input padho, `cheapestDescent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-triangle-smallest-offerin-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: har baar agla sasta stall le lena.

**Triangle ko neeche se solve karo, jawab upar milta hai.**
