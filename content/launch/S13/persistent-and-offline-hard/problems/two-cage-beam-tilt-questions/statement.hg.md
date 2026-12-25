Ek coal mine me ek beam ke do siron par do cages latke hain. Beam ka **tilt** matlab left cage ka weight minus right cage ka weight. Tilt `k` se upar ya `-k` se neeche jaate hi beam toot jaata hai.

Ek line me `n` crates hain, aur crate `i` ka weight `w[i]` hai. Ek plan `(l, r, x)` aise chalta hai: shuru me tilt `x` hai, aur crates `l, l+1, ..., r` isi order me ek ke baad ek load hote hain. Har crate left cage me ya right cage me jaata hai, jaisa foreman chahe. Koi crate chhoda ya nikala nahi ja sakta. Har ek crate ke baad tilt `-k` aur `k` ke beech hona chahiye.

**`q` plans me se har ek ke liye batao ki aakhri crate ke baad tilt ki absolute value kam se kam kitni ho sakti hai.** Agar foreman kuch bhi kare aur beam toot hi jaaye, to jawab `-1` hai. Plans ek doosre par asar nahi daalte.

Function `smallestTilt(n, k, w, plans)` likho (Python aur C me: `smallest_tilt`) jo saare jawab order me lautaye.
