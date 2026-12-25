## Samasya

**Wo jodiyan gino jisme D se zyada kam rating wali team upar rahi.**

```text
Input       Output
5 2         3
4 9 5 8 3
```

4, 9 aur 8 se upar raha, aur 5, 8 se upar. Ye 3 ulatfer hain.

## Samasya samjho

- List final table hai, best jagah pehle.
- Jodi me neeche wali jagah ki rating `D` se zyada badi honi chahiye.
- Ginti karib 5 billion tak ja sakti hai.

> **Note:** Gap D se strictly bada hona chahiye.

## Hal tak pahuncho

### Example 1: chhoti table

D = 1 aur ratings 3, 6, 4, 8 lo. 6 ke liye ek purani rating 5 se chhoti hai. 4 ke liye 3 se chhoti koi nahi. 8 ke liye 3, 6 aur 4 teeno 7 se chhoti hain. Jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki har team sirf apne upar wali teams ke baare me poochhti hai.

### Brute force

Har jodi milao. 100000 teams par ye karib 5 billion comparisons hain.

### Optimal

Table me neeche chalo. Abhi padhi team har us purani team ke saath ulatfer banati hai jiski rating `value − D` se chhoti hai. Sorted alag ratings par Fenwick tree ye ginti batata hai aur nayi rating leta hai, dono logarithmic time me. Pehle query, phir insert, taaki team khud ko na gine.

## Code likho

Input padho, `countUpsets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:league-upsets-by-wide-margin-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: jawab int me rakhna, ya theek D wale gap ko ginna.

**Margin wali jodiyan ginni hon to ek baar chalo aur tree se pehle walon ke baare me poochho.**
