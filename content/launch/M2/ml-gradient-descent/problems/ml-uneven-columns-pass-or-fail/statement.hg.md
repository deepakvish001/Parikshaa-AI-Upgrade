Labelled paani ke samples par NumPy me koi bhi classifier train karo aur naye samples ke liye 0 ya 1 predict karo.

Har row ek sample hai. Har column ki apni unit hai: ek me values 40000 ke paas jo kuch sau se badalti hain, doosre me 0.02 ke paas jo 0.001 se badalti hain. Label `1` safe, `0` safe nahi.

- Column ki values ek beech ke aas paas phaili hain, aur chhota column bade jitna hi zaroori ho sakta hai. Koi column har row me same bhi ho sakta hai.
- Label columns ke ek weighted sum par chalta hai: sum ek chhupe cut se upar ho to safe. Cut beech me hona zaroori nahi, to ek label bahut kam ho sakta hai.
- 100 me se 4 tak purane labels galat likhe gaye.
- Naye samples usi rule par chalte hain, par mix bahut alag ho sakta hai: lagbhag saare ek taraf.

**`predict_unseen(X, y, Z)` likho.** `X` ki shape `(n, d)` (purane samples), `y` ki `(n,)` jisme 0 aur 1, dono kam se kam ek baar, aur `Z` ki `(q, d)` (naye samples).

**`q` predictions ka array return karo, har ek 0 ya 1.** Koi bhi NumPy tareeka chalega. Inputs ko mat badalna.

**Bar:** har case me 100 me se kam se kam 90 predictions sahi, yaani `right · 10 ≥ q · 9`. Sahi jawab input me nahi. Aas paas ka program tumhare predictions print karta hai.
