## Samasya

**Same model ke ek cover aur ek guard ke wo pairs gino jinka total `lo` se `hi` tak ho.**

```text
Input             Output
4 4 300 500       8
1 1 1 2
100 200 300 250
1 1 1 2
100 200 300 100
```

Model 1 ke teen covers 2, 3 aur 2 combo dete hain, aur model 2 ek, to jawab 8 hai.

## Samasya samjho

- Cover aur guard tabhi judte hain jab unka model same ho.
- Range ke dono sire chalte hain: total `lo` ya `hi` ke barabar ho to bhi ginte hain.
- Har item alag hai, chahe do ek jaise dikhein.

> **Note:** Ginti lagbhag 2.3 billion tak ja sakti hai, jo 32-bit int me nahi aati.

## Hal tak pahuncho

### Example 1: ek model aur ek tang range

Covers 10 aur 30 lo, guards 5, 15 aur 25, aur range 30 se 40. Cover 10 ko 20 se 30 wala guard chahiye, to sirf 25 fit hai. Cover 30 ko 0 se 10 wala guard chahiye, to sirf 5 fit hai. Jawab 2 hai. Cover mehnga hua to sahi guards ka block neeche khisak gaya.

**Kyun ye example?** Isse dikhta hai ki block kabhi wapas upar nahi jaata, isiliye do pointers kaafi hain.

### Brute force

Har cover ko har guard ke saath aazmao aur model aur total check karo. Sabse bade size par ye lagbhag 2.3 billion pairs hain, bahut slow.

### Optimal

Sirf same model matter karta hai, to guards ko model se baanto aur har group sort karo. Covers ko model aur price se sort karo. `x` price wale cover ke liye sahi guards `lo - x` se `hi - x` tak hain. `x` badhne par ye dono limits sirf ghat-ti hain, to ek pointer block ka ant aur doosra shuruaat batata hai. Dono sirf left chalte hain. Har cover ke liye block ka size jodo. Sabse bada kharcha sorting ka hai.

## Code likho

Input padho, `countCombos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cover-and-guard-combos-in-rang-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: lower pointer chalate waqt `>=` ki jagah `>` likhna, jisse `lo` ke barabar wale total chhoot jaate hain.

**Jab pair ko ek key share karni ho, pehle group karo; phir range ka sawaal do chalte pointers ban jaata hai.**
