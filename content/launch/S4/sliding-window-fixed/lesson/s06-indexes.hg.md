Is topic ke zyaadatar bugs off by one hote hain. Ye 4 baatein ek baar pakki karo, aur har baar jaancho.

| sawaal | 0-based jawab |
|---|---|
| Kitni windows? | n - k + 1 |
| `s` se shuru hone wali window | `a[s .. s + k - 1]` |
| `i` par khatam hone wali window | `a[i - k + 1 .. i]` |
| `a[i]` aaye to kaun jaata hai? | `a[i - k]` |

Ek jhatpat jaanch: n = 10 aur k = 4 ke saath aakhri window `a[6 .. 9]` hai. Uska start n - k = 6 hai, to starts 0 se 6 tak hain. Ye 7 windows hain, aur 10 - 4 + 1 = 7.

Loop ki 2 aam shakalein hain:

1. Pehli window build karo, phir `for i = k to n - 1`: slide karo, phir window use karo. Ye Worked example 1 ki shakal hai.
2. 1 loop `for i = 0 to n - 1`: `a[i]` jodo; agar `i >= k`, to `a[i - k]` hatao; agar `i >= k - 1`, to window bhari hai, use karo. Ye Worked examples 2 aur 3 ki shakal hai.

Frequency tables ke liye 2nd shakal sahi likhna aasan hai. Test `i >= k - 1` kehta hai "window me k values hain". Test `i >= k` kehta hai "kuch jaana chahiye".

> **Note:** Agar problem din 1 se n ki baat kare, to ek baar convert karo. 0-based window `a[s .. s + k - 1]` din s + 1 se s + k hai.
