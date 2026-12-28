## Samasya

**Gino ki message ke andar kaunsi id kis id ke theek baad kitni baar aayi, aur har row ko shares mein badlo.**

```text
Input     Output
1         2 1.000000
3 2 4     1 0.500000
3 1 0 2   2 1.000000
2 0 2     0 0.000000
0 2
3 0
2 4
1 2
```

Shabd 0 dono messages mein hai aur har baar uske baad shabd 2 aata hai: count 2, share 1. Start mark ke baad ek baar 1 aur ek baar 0 aata hai, isliye 0 ka share 0.5 hai.

## Samasya samjho

- $m$ shabdon ka message $m + 1$ pairs deta hai, isliye khaali message 1 deta hai.
- Row pehle wali id hai aur column baad wali.
- End mark ki row hamesha zeros hai: uske baad kuch nahi aata.

> **Note:** Yahan start aur end marks ki ids alag hain. Isse end mark ki khaali row saaf dikhti hai.

## Hal tak pahuncho

### Example 1: do chhote messages

`V = 2` lo, aur messages `1 1` aur ek khaali. Pehle wali ids: `2 1 1 2`. Baad wali ids: `1 1 3 3`. Pairs hain (2, 1), (1, 1), (1, 3), (2, 3). Row 2 mein do baar one hai, isliye dono shares 0.5 hain. Row 1 bhi waisi hi hai.

**Kyun ye example?** Khaali message start row ko badalta hai, aur ye bhoolna aasaan hai.

### Brute force

Har poochhe gaye cell ke liye saare pairs par dobara chalo. 2000 cells aur 100,000 shabdon par ye 200 million steps hain.

### Optimal

Har message se pehle `V` daalo to pehle wali ids milti hain, aur har message ke baad `V + 1` daalo to baad wali ids. Dono arrays aamne saamne baithte hain. Har pair ko number do, row guna `V + 2` plus column, numbers ko ek baar gino, aur result ko square table mein modo. Har row ko uske sum se divide karo, ya sum 0 ho to 1 se.

## Code likho

Input padho, `next_word_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(words + n + V^2) hai aur extra space O(words + V^2) hai.

Aam galti: Saare messages ko ek lamba text bana kar us par khisakna. Tab lagta hai ki end mark ke baad start mark aata hai.

**Pehle har sentence par marks lagao; phir jo bhi pair ginoge wo asli hoga.**
