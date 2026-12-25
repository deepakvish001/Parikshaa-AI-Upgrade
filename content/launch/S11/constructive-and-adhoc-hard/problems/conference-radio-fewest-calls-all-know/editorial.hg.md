## Samasya

**Zyada se zyada `k` logon wali sabse kam radio calls me har keeper ko saari khabar pahunchao.**

```text
Input   Output
1       4
4 2     2 1 3
        2 2 4
        2 3 4
        2 1 2
```

Do jodon ke andar ek-ek call ke baad har jode ko do khabrein pata hain. Phir do aur calls, har ek me dono jodon se ek keeper, sabko chaaron khabrein de deti hain.

## Samasya samjho

- Ek call 2 se `k` keepers ki jaankari poori tarah mila deti hai.
- Kram matter karta hai: khabar sirf baad ki calls se aage jaati hai.
- Sirf calls ki ginti sabse kam honi chahiye; unme kaun hai, ye aazad hai.

> **Note:** Ek keeper sab ikattha karke phir sunaye, ye sahi hai, par `n`, `k` se bada ho to kabhi best nahi.

## Hal tak pahuncho

### Example 1: do logon wale radio par chaar ki team

`n = 6`, `k = 2` lo. Pehle keepers 5 aur 6, keepers 1 aur 2 ko report karte hain. Team 1, 2, 3, 4 rows (1,2), (3,4) aur columns (1,3), (2,4) me call karti hai. Ab chaaron sab jaante hain. Keepers 5 aur 6 ko wapas call hoti hai. Kul 8 calls.

**Kyun ye example?** Isme teeno stage dikhte hain: andar report, chhoti team me milana, aur wapas batana.

### Brute force

Calls ke har mumkin kram ko, chhote se shuru karke, aazmao. Kram bahut tezi se badhte hain, isliye ye sirf karib 6 keepers tak chalta hai.

### Optimal

Agar `n > k*k`, to `k*k` ki team lo. Baaki log `k-1` ke tukdon me report karte hain, team `k` row calls aur `k` column calls karti hai, aur wahi tukde wali calls jawab wapas le jaati hain. Warna keepers ko `r = ceil(n/k)` groups me baanto. Har group ke baat karne ke baad, har group se ek keeper wali call sab jaanti hai, aur baad ki calls ko bas ek jaankaar member chahiye. Agar aakhri group ka size `s` hai aur `r-1+s <= k`, to wo apni call chhod kar pehli milane wali call me aa jata hai.

## Code likho

Input padho, `radioCalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:conference-radio-fewest-calls-run]]

Time complexity O(n·√n) at most hai aur extra space O(n) hai.

Aam galti: chhote se aakhri group ko bhoolna, jisse theek ek call barbaad hoti hai.

**Ek hi call me kai logon ko poori khabar dena hi aakhir me calls bachata hai.**
