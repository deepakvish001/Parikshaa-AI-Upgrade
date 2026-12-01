Ye wo galtiyan hain jo boundary searches ko sabse zyada todti hain. Har ek sample pass karti hai aur kisi hidden test par fail hoti hai.

- **Pehle match par ruk jaana.** `8 8 8 8` par purana template index 1 lautata hai, pehli copy nahi. First aur last ke liye match sirf `ans` update karta hai, aur search chalta rehta hai.
- **Default check kiye bina `a[ans]` padhna.** Kuch true na ho to first true n lautata hai, aur last true -1. `a[n]` aur `a[-1]` array ke bahar hain. Pehle `ans < n` ya `ans >= 0` check karo.
- **Predicate galat disha me.** First true ko F…F T…T chahiye. Agar first true ko `a[i] <= x` par chalao, jo T…T F…F hai, to index 0 ya bekaar jawab milta hai. Code se pehle chhote array ke liye F aur T ki row banao.
- **First true wale predicate ke saath `partition_point`.** Use true hissa pehle chahiye. Pehli value ≥ x par pahunchne ke liye `v < x` do, `v >= x` nahi.
- **Rotated search me `a[lo] < a[mid]`.** `3 1` par 1 dhoondhna fail hota hai: `lo = mid = 0` par strict test kehta hai left half sorted nahi. `a[lo] <= a[mid]` likho.
- **Repeats ke saath turn predicate.** Values repeat hone par `a[i] <= a[n - 1]` monotone nahi: `7 7 7 7 2 7 7` par ye kehta hai turn 0 hai. Turn ke liye scan use karo, ya search ke andar repeat fix.
- **Ye maanna ki repeats ke saath bhi O(log n) milta hai.** Repeats ke saath rotated search worst case me O(n) hai. Bahut queries hon to turn ek baar dhoondho, phir 2 runs me search karo.
- **Barabar padosiyon ke saath "peak" ka matlab bhoolna.** Peak search wo cell dhoondhta hai jise koi padosi nahi harata. Agar problem dono padosiyon se strictly oonchi cell maange, to `4 4 4` me aisi koi nahi, aur koi search use nahi dhoondh sakta. Barabar values ke liye statement ka niyam padho.
- **Partition search me bina clamp ki range.** i ko `[max(0, k - m), min(k, n)]` me rehna chahiye. 0 se shuru ya k par khatam karne se B chhota ho to `B[k - 1]`, ya end ke aage `A[i]` padha jaata hai.
- **Values par search ke liye `int`.** 10^18 tak ki range `int` ko turant overflow karti hai. `lo`, `hi`, `mid` aur `ans` ke liye C++ me `long long` aur Java me `long` use karo.

Ek test plan jo inhe pakadta hai: 1 value ka array, dono order me 2 values, saari values barabar, x sabse chhota, x sabse bada, x beech me gayab, x repeats ke lambe block me, 0 se rotation, aur aisa rotation jo doosre run me 1 value chhode.
