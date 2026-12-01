Neha ek typing app par practice karti hai. App me n lessons ek fixed kram me hain, aur lesson i `a[i]` seconds leta hai. Free period me uske paas T seconds hain. Wo lagaatar lessons ka ek **stretch** chunti hai, ek pehle lesson se ek aakhri tak, aur sab karti hai. **Kitne alag stretches ka total time zyada se zyada T hai?**

Pehli line me `n` aur `T` hain (1 ≤ n ≤ 10^5, 1 ≤ T ≤ 10^14). Doosri line me `n` numbers hain: lessons 1 se `n` tak ka time, har ek 1 se 10^9 tak. 1 number print karo: kitne stretches ka total zyada se zyada `T` hai. `T` ke barabar total fit hota hai. Agar koi lesson fit nahi hota, to 0 print karo.

3 cheezon par nazar rakho: ek akela lesson `T` se lamba ho sakta hai, to window khaali ho sakti hai; ginti 2^31 - 1 paar kar sakti hai; aur sum bhi 2^31 - 1 paar kar sakta hai.

`n = 6`, `T = 10` aur times `4 2 6 3 1 5` ke liye saare 6 akele lessons fit hote hain, 5 pairs fit hote hain, aur 3 ke 2 runs fit hote hain: `6 3 1` milkar 10 aur `3 1 5` milkar 9. Lagaatar 4 lessons fit nahi hote. `13` print karo. `n = 4`, `T = 5` aur times `3 7 2 2` ke liye lessons 3, 2 aur 2 akele fit hote hain, aur `2 2` pair ki tarah fit hota hai. `4` print karo.
