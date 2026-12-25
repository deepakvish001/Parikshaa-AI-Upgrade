## Samasya

**Har section ke liye k-th sabse chhota saal batao jiske coins ki ginti usme odd hai.**

```text
Input           Output
7 4             9
4 9 4 2 9 9 6   -1
1 3 1           4
3 3 2           6
2 5 2
1 7 2
```

Trays 1 se 7 me odd ginti wale saal 2, 6 aur 9 hain. Saal 4 ke do coins hain, to wo paired hai. k = 2 par jawab 6 hai.

## Samasya samjho

- Sirf trays `l` se `r` gine jaate hain.
- Saal tab unpaired hai jab section me uski ginti odd ho.
- `-1` ka matlab hai aise saal k se kam hain.

> **Note:** Odd saalon ki ginti prefix totals ghata kar nahi milti, isliye window khud chahiye.

## Hal tak pahuncho

### Example 1: ek coin hilta hai

Coins 3 5 3 5 5 lo. Paanchon trays ka unpaired saal sirf 5 hai. Tray 1 hatao: ab saal 3 ka ek coin hai, to unpaired saal 3 aur 5 hain, aur doosra 5 hai.

**Kyun ye example?** Ek coin ke jaane se ek saal palat-ta hai, aur kuch nahi badalta.

### Brute force

Har sawaal par section ka har coin ek set me palto aur sort karo. Ek sawaal n ya usse zyada steps ka hai, bahut slow.

### Optimal

Offline Mo order me solve karo, to dono sire kul lagbhag n · √q baar hilte hain. Har move saal ka flag palat-ta hai aur uske 316 saal wale block ki ginti me 1 jodta ya ghatata hai. Jawab ke liye jin blocks ki ginti k se chhoti hai unhe poora chhodo aur k ghatao, phir ek block ke andar chalo. Move O(1) hai aur sawaal O(√V). Tree ya set laakhon moves par logarithm ka kharcha daal deta.

## Code likho

Input padho, `unpairedYears` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-year-with-unpaired-coin-run]]

Time complexity O(n · √q + q · √V) hai aur extra space O(n + V + q) hai.

Aam galti: sorted set rakhna aur usme k elements ek-ek karke chalna, jo ek sawaal par O(n) hai.

**Mo ke andar aisa structure chuno jiska update bahut sasta ho, chahe sawaal thoda mehenga ho.**
