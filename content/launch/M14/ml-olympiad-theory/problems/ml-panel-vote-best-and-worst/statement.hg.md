Ek chess club ke paas `n` models ka panel hai. Har position par har model kehta hai "White jeetega" ya "White nahi jeetega". Club ki positions par model `i` ke sahi hone ka chance `p[i]` hai. Poora panel kisi position par **sahi** kehlata hai jab uske `n` models mein se **kam se kam `k`** sahi hon.

Kisi ne nahi dekha ki models ki galtiyan ek doosre ke saath kaise chalti hain. Wo ek hi positions par fail ho sakte hain, alag alag par, ya kisi aur pattern mein; sirf ye `n` akele chances pata hain.

$$V = \text{chance that at least } k \text{ of the } n \text{ models are right}$$

**`vote_range(p, k)` likho.** `p` length `n` ka 1-D float array hai aur `k` 1 se `n` tak ka `int`. Do numbers return karo, `low` aur `high`: $V$ ki sabse chhoti aur sabse badi value, sahi-galat ke un **sabhi** joint patterns par jinme har model `i` theek `p[i]` chance se sahi ho. Dono values sach mein kisi pattern se milni chahiye; jis bound tak koi pattern na pahunche wo jawab nahi hai.

Models independent nahi hain, jab tak koi pattern khud unhe aisa na bana de. `p` ko mat badalna.
