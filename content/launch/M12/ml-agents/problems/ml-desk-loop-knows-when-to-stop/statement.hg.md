Agent ke log ko chaar limits ki kai settings par replay karo, aur batao har run kahan aur kyun rukta hai.

Log me `n` steps hain. Step $i$ (0 se) ka call number `calls[i]` (same number yaani same tool same arguments ke saath), time `secs[i]` aur daam `cost[i]` hai. Setting `S` steps, `T` seconds, `M` rupees aur `R` repeats hai. Har setting log ko step 0 se replay karti hai. Har step se pehle wo ye sawaal **isi order me** poochti hai aur pehle haan par rukti hai:

1. Saare `n` steps ho gaye? Reason `done`.
2. `S` steps ho chuke? `steps`.
3. Use hua time `T` ke barabar ho gaya? `time`.
4. Is step ke daam ke saath kharch `M` se zyada ho jaayega? `money`.
5. Is step aur isse pehle ke `window - 1` steps me (shuru me kam), kya is step ki call `R` se zyada baar aati hai? `same`.

Koi haan nahi to step shuru hota hai aur uska daam diya jaata hai. Agar wo trip ke shuru se `T` seconds ke baad khatam ho, to `T` par kat jaata hai: reason `time`, use hua time `T`, daam **diya hua rehta hai**, aur step done **nahi** ginta. Warna wo done hai aur loop aage chalta hai.

**`replay(calls, secs, cost, window, limits)` likho.** `limits` `(q, 4)` shape ka integer array hai, har setting ki row `S, T, M, R`. **Do cheezein return karo:** `q` reasons ki list, aur `(q, 3)` shape ka integer array: done steps, use time aur kharch. Har setting usi log par naye sire se shuru hoti hai. Inputs ko mat badalna.

20,000 steps wale log ke liye 12,000 settings ho sakti hain.
