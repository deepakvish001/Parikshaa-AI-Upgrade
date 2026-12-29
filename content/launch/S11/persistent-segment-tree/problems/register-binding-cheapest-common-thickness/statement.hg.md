`n` registers ek line me hain, aur register `i` me `a[i]` pages hain. Set `l..r` bind karne ke liye uske saare registers me **pages ki ginti ek jaisi** `T` karni hoti hai.

- Jis register me `T` se kam pages hain, usme khaali pages jode jaate hain. Har joda hua page `u` rupaye ka hai.
- Jis register me `T` se zyada pages hain, uske aakhri pages kaate jaate hain. Har kata page `d` rupaye ka hai.

**`q` alag sawaalon `l`, `r`, `u`, `d` me se har ek ke liye sabse kam total kharcha batao, aur wo sabse chhota `T` jisse ye kharcha aata hai.** Koi register sach me nahi badalta.

Function `bestThickness(n, a, q, l, r, u, d)` likho (Python aur C me: `best_thickness`) jo har sawaal ke liye `T` aur kharche ki jodi lautaye.
