## Samasya

**Sabse achhe weights, har column ka naya hissa aur miss ki length nikalo, aur columns paas paas hon to bhi digits mat khoo.**

```text
Input    Output
1        1.000000 2.000000
3 2      5.000000 2.236068
3 1 13   11.180340
4 3 4
0 2 9
```

Pehle column (3, 4, 0) ki length 5 hai aur doosre ka fresh hissa 2.236068 lamba hai. Weights 1 aur 2 ke baad miss 11.180340 hai.

## Samasya samjho

- Mirror lengths nahi badalta, isliye `A` aur `y` ek saath usse guzren to sabse achhe weights wahi rehte hain.
- Column `j` ka mirror sirf row `j` se neeche ki rows par kaam karta hai.
- Diagonal ka number negative ho sakta hai; uska size hi fresh length hai.

> **Note:** Floating numbers mein lagbhag 16 digits hote hain. Do columns 6th digit mein alag hon to jawab ke lagbhag 10 digits safe hain. Pehle table square karne par 6 aur chale jaate hain.

## Hal tak pahuncho

### Example 1: ek column, do samples

Ek column (3, 4), y hai (10, 5). Mirror column ko (-5, 0) par aur y ko (-10, 5) par bhejta hai. Weight -10 / -5 = 2 hai aur miss 5. Check: (10, 5) - 2 · (3, 4) = (4, -3), jiski length 5 hai.

**Kyun ye example?** Weight aur miss dono ek hi move se nikalte hain, aur check mein koi trick nahi chahiye.

### Brute force

Wahi school wale steps exact fractions mein kuch nahi khote, par fractions badhte jaate hain aur 12000 rows par bahut zyada time lagta hai.

### Optimal

y ko table ke saath rakho. Har column ke liye wo mirror banao jo use diagonal ke neeche saaf kare, aur baad ke saare columns aur y ko usse guzaaro. Phir triangle ko neeche se solve karo. Row `n` ke neeche ke y numbers tak koi weight nahi pahunchta: unki length hi miss hai.

## Code likho

Input padho, `best_mix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n^2) hai aur extra space O(m · n) hai.

Aam galti: Mirror ke liye paas wala side chunna. Jo column pehle se apni axis par hai, uske liye mirror ka arrow do barabar numbers ka farq ban jaata hai.

**Jis table ke columns lagbhag ek jaise hon, use square mat karo; use ghumao.**
