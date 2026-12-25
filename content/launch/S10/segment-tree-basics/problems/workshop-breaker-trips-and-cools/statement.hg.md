Ek workshop me `n` machines hain, jo ek ke baad ek chalu ki jaati hain. Uska breaker ek **heat** level rakhta hai, `0` se `c - 1` tak ka whole number.

Jab machine `i` chalu hoti hai, heat me `w[i]` judta hai. **Agar heat `c` ya usse zyada ho jaaye, to breaker trip karta hai. Trip ke baad heat theek `0` hoti hai**; bacha hua hissa kho jaata hai. Workshop wala turant reset karke agli machine chalu karta hai.

Tumhe `q` events kram se milte hain:

- `1 i x`: ab `w[i] = x`.
- `2 l r h`: heat `h` hai, aur machines `l, l+1, ..., r` isi order me chalu hoti hain. **Print karo ki breaker kitni baar trip karta hai aur aakhir me heat kitni hai.**

Sawaal se kuch nahi badalta. Function `breakerRuns(c, w, events)` likho (Python aur C me: `breaker_runs`) jo har type 2 event ke liye ek pair (trips, heat) lautaye.
