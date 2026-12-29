**One-way metro map se zyada se zyada kitne arrows hataye ja sakte hain, ye nikaalo.**

- `k` lines par `n` stations hain. Har station theek ek line par hai.
- Line apne stations se diye gaye order me guzarti hai, to line ke har station se usi line ke agle station tak ek **hop** hai.
- `m` one-way walkways bhi hain. Har ek, ek station se doosre station tak ka hop hai, same line par ya alag line par.
- Lines ke saare hops aur saare walkways alag alag hain. Agar tum ek station chhod do, to koi raasta tumhe wahan wapas nahi laata.
- Map par har hop (line ya walkway) ka ek arrow hai, aur inme se koi bhi hataya ja sakta hai.
- Har do stations `x` aur `y` ke liye: agar pehle arrows par chal kar `x` se `y` ja sakte the, to naye map par bhi ja sako.

Function `spareHops(n, lines, walkways)` likho (Python aur C me: `spare_hops`) jo ye number lautaye.
