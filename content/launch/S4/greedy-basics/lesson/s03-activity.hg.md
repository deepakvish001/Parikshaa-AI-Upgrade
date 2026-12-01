Classic greedy problem **activity selection** hai. Nagpur ke ek college me 1 seminar hall aur 8 booking requests hain, har ek ka start aur end time. 2 talks tab clash karti hain jab wo overlap karein; jo talk 7 par khatam ho aur jo 7 par shuru ho, wo clash **nahi** karti. **Hall sabse zyada kitni talks rakh sakta hai?**

Try karne ke liye 4 natural rules hain, har ek apne tareeke se "abhi sabse accha":

| rule | uske peeche ka idea |
|---|---|
| earliest start first | shuru me hall khaali mat chhodo |
| shortest first | chhoti talk kam time rokti hai |
| fewest clashes first | jo talk kam talks se clash kare wo kam talks ki keemat leti hai |
| **earliest finish first** | hall jitni jaldi ho sake khaali karo |

Sirf aakhri hamesha sahi hai. Counter-examples wala section baaki 3 ko todta hai, har ek ko ek chhote input se.

**Algorithm.** Talks ko end time se sort karo. `lastEnd` rakho, li gayi aakhri talk ka end, jo har time se neeche shuru hota hai (hum -1 lete hain). Talks ko order me dekho: agar koi talk `lastEnd` par ya uske baad shuru ho, to use lo aur `lastEnd` ko uske end par set karo; warna use chhodo. Bas itna hi.

```text
sort talks by end
lastEnd = -1, taken = 0
for each talk (s, e) in that order:
    if s >= lastEnd: take it; lastEnd = e; taken++
```

8 requests `[4,7] [1,3] [6,8] [10,13] [2,5] [8,10] [3,9] [7,11]` par sorted order `[1,3] [2,5] [4,7] [6,8] [3,9] [8,10] [7,11] [10,13]` hai. Loop `[1,3]` leta hai, `[2,5]` chhodta hai, `[4,7]` leta hai, `[6,8]` aur `[3,9]` chhodta hai, `[8,10]` leta hai, `[7,11]` chhodta hai aur `[10,13]` leta hai, kyunki 10 >= 10: chhoona allowed hai. Jawab 4 hai. Dry-run wala section ye run frame by frame chalata hai.

**Sirf `lastEnd` kyun?** Ab tak li gayi har talk `lastEnd` par ya usse pehle khatam hoti hai, kyunki ends sorted order me aate hain. To nayi talk kisi li gayi talk se theek tab clash karti hai jab wo `lastEnd` se pehle shuru ho. 1 comparison poori list ke check ki jagah le leta hai.

**Cost.** Sort O(n log n) hai aur loop O(n). List ke alawa memory O(1) hai, ya O(n) agar chuni gayi talks bhi rakho.

**Chhoone ka rule problem ka hissa hai.** Agar problem kahe ki t par khatam hone wali talk t par shuru hone wali se clash karti hai, to test `s > lastEnd` ban jaata hai. Statement ki ye line do baar padho; is problem me ye sabse aam galat jawab hai.
