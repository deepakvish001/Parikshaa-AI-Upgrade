`n` village lines hain, aur line `i` par `d[i]` load hai. Ek solar hub `s` capacity se shuru hota hai.

Hub aisi line jod sakta hai jo abhi judi nahi hai, agar line ka load **hub ki abhi ki capacity se zyada na ho**. Har judi line apne rooftop panels laati hai, to jodne ke baad **capacity `d[i]` se badh jaati hai**. Hub jitni lines kabhi bhi jod sakta hai, sab jodta hai.

Tumhe `q` events kram se milte hain:
- `1 i x`: line `i` ka load `x` ho jaata hai.
- `2 s 0`: ek trial run `s` capacity aur bina kisi judi line se shuru hota hai. **Aakhri capacity aur judi lines ki ginti print karo.**

Trial se kuch nahi badalta: agla trial phir bina kisi judi line se shuru hota hai.

Function `hubRuns(load, events)` likho (Python aur C me: `hub_runs`) jo har type 2 event ke liye ek pair (capacity, lines) lautaye.
