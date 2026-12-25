## Samasya

**Row ko aise batches me kaatne ke tareeke gino jinka size sahi ho, pehla server strictly sabse bada aur aakhri strictly sabse chhota ho.**

```text
Input     Output
4 1 4     5
5 3 4 2
```

`5 3 4 2` me akele servers, jodi `5 3`, jodi `4 2` aur poori row safe hain. Ye blocks row ko 5 tareekon se bharte hain.

## Samasya samjho

- Cut do padosiyon ke beech lagta hai; servers ka kram kabhi nahi badalta.
- Barabari batch tod deti hai: pehla aur aakhri server top aur bottom par akele hone chahiye.
- Jawab bahut bada ho sakta hai, isliye modulo `1000000007` lete hain.

> **Note:** Dono niyam sirf do kinaare wale servers ki baat karte hain.

## Hal tak pahuncho

### Example 1: chhe servers

`8 5 6 3 7 2` lo aur value 3 par khatam hone wala batch dekho. 3 se badi na hone wali koi pichli value nahi, to har start kaafi naya hai. Mumkin pehle server wo hain jo apne baad walon se bade hain: 8, 6 aur khud 3.

**Kyun ye example?** Isse dikhta hai ki 5 start nahi ban sakta: 6 usse bada hai, aur wo hamesha ke liye haar gaya.

### Brute force

Har end ke liye har start aazmao aur batch ke saare servers check karo. `K` jab `10^5` ke paas ho to ye limit se bahut bahar hai.

### Optimal

`f(i)` pehle `i` servers ke tareeke hain. End `i` ke liye start `l` tab chalta hai jab `m[l]` uske baad `i` tak sab se bada ho: yahi girti values wale stack ki entries hain. Aakhri server sabse chhota tab hai jab `l` us nazdeeki pichli jagah ke baad ho jahan value `m[i]` ya kam hai; ye doosra stack batata hai. Size limits bhi lagao. Allowed starts pehle stack ka ek lagataar hissa hain. Us stack ke saath `f(l-1)` ke running sums rakho. Do binary search se wo hissa milta hai.

## Code likho

Input padho, `drainPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drain-batches-leader-and-close-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Jahan barabar value pop honi chahiye wahan `<` likhna, jisse batch me do barabar leader aa jaate hain.

**Stack se ek baar hata start dobara kabhi valid nahi hota.**
