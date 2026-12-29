`n` porters `L` metre lambe footbridge par chal rahe hain. **West end** (point `0`) deewar se band hai aur **east end** (point `L`) khula hai. `q` sawaalon ke jawab do: **`k`-va utarne wala porter kaun hai, aur wo kis second par utarta hai?**

- Porter `i` deewar se `pos[i]` metre door se shuru karta hai aur east (`E`) ya west (`W`) ki taraf theek 1 metre per second chalta hai.
- Do porters milte hain to ek dusre ko paar nahi kar sakte. Dono turant wapas mud jaate hain.
- Jo porter deewar tak pahunchta hai wo turant wapas mudta hai.
- Jo porter east end tak pahunchta hai wo utar jaata hai.
- Mudne me koi time nahi lagta. Do porters do poore seconds ke beech me bhi mil sakte hain.

Function `leaveOrder(L, pos, dir, ks)` likho (Python aur C me: `leave_order`) jo har sawaal ke liye porter ka number (`1` se `n`, input ke order me) aur second bataye.
