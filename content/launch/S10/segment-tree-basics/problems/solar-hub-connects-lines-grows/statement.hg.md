Capacity `s` se shuru karke nikaalo ki hub aakhir me kitni capacity par pahunchta hai aur kitni lines jodta hai.

`n` lines hain, line `i` ka load `d[i]`. Hub na judi line jod sakta hai agar uska load **hub ki abhi ki capacity se zyada na ho**. Jodne ke baad **capacity `d[i]` badh jaati hai**. Hub jitni lines jod sakta hai sab jodta hai.

`q` events hain, kram se:
- `1 i x`: line `i` ka load `x` ho jaata hai.
- `2 s 0`: capacity `s` aur bina kisi judi line ke trial shuru. **Final capacity aur judi lines ki ginti print karo.**

Trial kuch nahi badalta: agla phir bina judi line ke shuru hota hai.

Function `hubRuns(load, events)` likho (Python aur C me: `hub_runs`) jo har type 2 event ka ek pair (capacity, lines) lautaye.
