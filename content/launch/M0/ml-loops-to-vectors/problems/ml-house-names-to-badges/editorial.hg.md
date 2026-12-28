## Samasya

**Har bachche ke house number ko `k` jagah wali row mein badlo, jisme us house ki jagah 1 ho.**

```text
Input      Output
2          0 0 1 0
4 4        1 0 0 0
2 0 -1 2   0 0 0 0
2 3        0 0 1 0
1 1        0 1 0
           0 1 0
```

House 2 jagah 2 par 1 rakhta hai, ginti 0 se. `-1` wale bachche ki row zeros hi rehti hai.

## Samasya samjho

- Table mein hamesha `k` columns hain, chahe kuch houses khaali hon.
- Ek row mein ek hi 1 hai, ya naye bachche ke liye ek bhi nahi.

> **Note:** Models ko naam baar baar milte hain: sheher, rang, shabd. One-hot row bata deti hai "kaunsa", bina ye kahe ki ek naam doosre se bada hai.

## Hal tak pahuncho

### Example 1: teen bus routes

3 routes hain aur bachche routes 1, `-1` aur 0 lete hain. `0 0 0` wali 3 rows se shuru karo. Rows 0 aur 2 ke paas route hai. Row 0, column 1 par aur row 2, column 0 par 1 likho. Rows hain `0 1 0`, `0 0 0` aur `1 0 0`.

**Kyun ye example?** Bina route wala bachcha beech mein hai, isliye dikhta hai ki ek row chhodne se baaki rows apni jagah se nahi hilti.

### Brute force

Do loops mein har bachche ko har house se milao. Ye Python mein 200,000 sawaal hain, jabki har row mein sirf ek cell badal sakta hai.

### Optimal

Badalne wale cells pehle se pata hain: row `i`, column `houses[i]`. Wo row numbers rakho jahan house `-1` nahi hai, un rows ke houses lo, aur in saare cells mein ek hi step mein 1 likho. Dono arrays ki lambai same hai aur wo jodon ki tarah padhe jaate hain.

## Code likho

Input padho, `badge_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k) hai aur extra space O(n * k) hai.

Aam galti: `-1` ko column ki tarah use karna. NumPy use ant se ginta hai, isliye naye bachche chupchaap aakhri house mein chale jaate hain.

**Har 1 ki row aur column batao, phir sab ek saath likho.**
