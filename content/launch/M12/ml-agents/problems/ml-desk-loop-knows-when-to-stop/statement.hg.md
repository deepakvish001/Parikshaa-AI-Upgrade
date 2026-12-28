Travel desk ka ek helper loop mein kaam karta hai: tool call karo, result padho, agla tool call karo. Ek din wo ghanton gol gol ghoomta raha. Ab desk ko chaar limits chahiye, aur unhe aazmane ke liye ek lambi trip ka log hai.

Log mein `n` steps hain. Step $i$ (0 se) ka ek call number `calls[i]` hai (wahi number matlab wahi tool, wahi arguments), samay `secs[i]` aur daam `cost[i]`. Ek setting chaar numbers hai: `S` steps, `T` seconds, `M` rupaye aur `R` repeats. Desk log ko step 0 se dobara chalata hai. Har step se pehle wo ye sawaal **isi kram mein** poochta hai aur pehle haan par ruk jaata hai:

1. Kya saare `n` steps ho gaye? Kaaran `done` hai.
2. Kya `S` steps ho chuke hain? `steps`.
3. Kya laga hua samay `T` ke barabar ho chuka hai? `time`.
4. Kya kharch, is step ke daam ke saath, `M` se zyada ho jaayega? `money`.
5. Is step aur usse pehle ke `window - 1` steps mein (shuru mein kam), kya is step ka call `R` se zyada baar aata hai? `same`.

Koi jawab haan na ho to step shuru hota hai aur uska daam de diya jaata hai. Agar wo trip shuru hone ke `T` seconds baad se bhi der mein khatam hota, to use `T` par kaat diya jaata hai: kaaran `time` hai, laga samay `T` hai, daam **diya hua hi rehta hai**, aur step done mein **nahi** gina jaata. Warna step done hai aur loop aage chalta hai.

**`replay(calls, secs, cost, window, limits)` likho.** `limits` shape `(q, 4)` ka integer array hai, har setting ki ek row `S, T, M, R`. Do cheezein return karo: `q` kaarano ki list, aur shape `(q, 3)` ka integer array jisme done steps, laga samay aur kharch paisa ho. Har setting usi log par naye sire se shuru hoti hai. Inputs ko mat badalna.

20,000 steps ke log par 12,000 settings ho sakti hain.
