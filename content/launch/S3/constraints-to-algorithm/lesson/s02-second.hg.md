Judge machine ek second me kuch billion bahut chhote machine steps chalati hai. C++ ki `sum += a[i]` jaisi ek line unme se kai steps ban jaati hai, aur loop ka har chakkar `i` ko check karke badhata bhi hai. Isliye contest programmers ek gol number lete hain: **lagbhag 10^8 simple operations per second**. Simple operation matlab ek jod, ek tulna, array se ek read, ya tight loop ka 1 chakkar.

Is number se ginti ko time me badalna bas 1 division hai:

| Operations | 10^8 per second par time |
|---|---|
| 10^6 | 10 ms |
| 10^7 | 100 ms |
| 10^8 | lagbhag 1 second |
| 10^9 | lagbhag 10 second |
| 10^10 | lagbhag 100 second |

To 1-second limit tumhe lagbhag 10^8 operations ka budget deti hai, aur 2-second limit lagbhag 2 · 10^8.

**Ye sirf andaaze ka niyam kyun hai.** Asli speed 5 ya 10 guna tak alag ho sakti hai, dono taraf. 3 cheezein ise hilaati hain:

- **Constant factors.** Big-O inhe chhupa leta hai. Har chakkar me 1 jod wala loop, aur har chakkar me ek division, ek `map` lookup aur ek function call wala loop, dono O(n) hain. Doosra 20 guna dheema ho sakta hai.
- **Memory access.** Array ko kram se padhna tez hai, kyunki CPU paas-paas ki values saath me laata hai. Bade array me random jagah koodna, ya tree me pointers ke peeche chalna, har step ko kaafi dheema kar deta hai.
- **Input aur output.** Dheeme I/O se 10^6 numbers padhne me poore algorithm se zyada time lag sakta hai.

To 10^8 ko guide samjho. Usse kaafi neeche safe hai. Uske paas risky hai. Usse bahut upar fail hai.

**Hal kiya udaharan 1 (C++ aur Java).** Program 7 cases leta hai, formula se operations ki ginti nikalta hai, use 10^8 per second ke hisaab se milliseconds me badalta hai, aur faisla deta hai: 10^8 tak "fits", 3 · 10^8 tak "tight", usse upar "too slow". n = 10^5 par n² ko lagbhag 100 second chahiye. n = 500 par n³ tight hai: 1.25 · 10^8 steps, C++ me theek jab andar ka loop chhota sa ho.
