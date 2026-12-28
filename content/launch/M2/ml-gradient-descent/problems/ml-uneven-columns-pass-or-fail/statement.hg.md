Pahaadon ki ek lab jharnon ka paani test karti hai. Har sample naap ki ek row hai, aur har naap apni unit mein hai: ek column mein values 40000 ke paas ho sakti hain jo kuch sau se badalti hain, agle mein 0.02 ke paas jo 0.001 se badalti hain. Purane samples ka jawab lab ko pata hai: `1` yani surakshit, `0` yani surakshit nahi. Naye samples ke liye use prediction chahiye.

Data ke baare mein ye pata hai:

- Har column ki values kisi beech ki value ke aas paas phaili hain, aur chhoti values wala column utna hi maayne rakh sakta hai jitna badi values wala. Kisi column mein har row mein ek hi value bhi ho sakti hai.
- Jawab columns ke ek weighted sum par chalta hai: sum ek chhupe hue cut se upar ho to sample surakshit hai. Cut ka beech mein hona zaroori nahi, isliye ek jawab doosre se bahut kam mil sakta hai.
- 100 purane jawabon mein se 4 tak galat likhe gaye hain.
- Naye samples unhi instruments se aate hain aur wahi rule maante hain, par unka mix bahut alag ho sakta hai: lagbhag sab ek hi taraf ho sakte hain.

**`predict_unseen(X, y, Z)` likho.** `X` ki shape `(n, d)` hai: purane samples. `y` ki shape `(n,)` hai aur usme 0 aur 1 hain, dono kam se kam ek baar. `Z` ki shape `(q, d)` hai: naye samples. `q` predictions ka array return karo, har ek 0 ya 1. NumPy se bana koi bhi tareeka use kar sakte ho. Inputs ko mat badalna.

**Bar:** har case mein 100 mein se kam se kam 90 predictions sahi hone chahiye, yani `right · 10 ≥ q · 9`. Ginti judge karta hai; sahi jawab input mein nahi hain.

Function ke aas paas ka program cases padhta hai aur predictions print karta hai.
