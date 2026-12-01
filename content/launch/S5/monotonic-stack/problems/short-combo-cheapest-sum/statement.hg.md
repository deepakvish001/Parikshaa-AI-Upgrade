Bengaluru ke ek tech park ki canteen apne lunch counter par ek line me `n` dishes lagaati hai. Counter ke kram me unke daam `a[1], ..., a[n]` hain.

Is hafte canteen ek **combo offer** chala rahi hai. Combo lagaatar dishes ka koi bhi block `l..r` (jahan `l ≤ r`) hai jisme **zyada se zyada `W` dishes** hon, yaani `r − l + 1 ≤ W`. Combo ka **deal price** uski sabse sasti dish ka daam hai: tum us ek dish ke paise do aur block ki baaki dishes muft. Akeli dish bhi ek combo hai, aur uska deal price uska apna daam hai.

Manager, Mrs Iyer, jaanna chahti hain ki kaagaz par offer kitne ka pad sakta hai. **Zyada se zyada `W` lagaatar dishes ke saare combos ke deal prices ka jod print karo.**

Agar combo ki kai dishes ka sabse sasta daam barabar ho, to deal price phir bhi wahi ek daam hai, combo ke liye ek baar joda. Function `shortComboTotal(a, W)` (Python aur C me: `short_combo_total`) likho. Har combo par chalne me lagbhag `n · W` kadam lagte hain, jo `W` ke `n = 10^5` ke paas hone par bahut dheema hai; stack use karo. Jod lagbhag `5 · 10^15` tak ja sakta hai, isliye 64-bit integers lo.
