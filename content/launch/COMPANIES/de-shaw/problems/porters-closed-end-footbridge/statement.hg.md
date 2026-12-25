Railway yard ka ek patla footbridge `L` metre lamba hai. Uska **west end** (point `0`) ek deewar se band hai. Uska **east end** (point `L`) khula hai.

Us par `n` porters khade hain. Porter `i` deewar se `pos[i]` metre door hai aur east (`E`) ya west (`W`) ki taraf chalna shuru karta hai. Har porter theek 1 metre per second chalta hai.

- Jab do porters milte hain, to wo ek dusre ko paar nahi kar sakte. Dono turant wapas mud jaate hain.
- Jo porter deewar tak pahunchta hai wo turant wapas mudta hai.
- Jo porter east end tak pahunchta hai wo utar jaata hai aur chala jaata hai.

Mudne me koi time nahi lagta. Do porters do poore seconds ke beech me bhi mil sakte hain.

Supervisor `q` sawaal poochta hai. Har sawaal me ek number `k` hai. **`k`-va utarne wala porter kaun hai, aur wo kis second par utarta hai?**

Function `leaveOrder(L, pos, dir, ks)` likho (Python aur C me: `leave_order`) jo har sawaal ke liye porter ka number (`1` se `n`, input ke order me) aur second bataye.
