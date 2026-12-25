Ek one-way metro me `k` lines par `n` stations hain. Har station theek ek line par hai. Line ki train apne stations se diye gaye order me guzarti hai, to line ke har station se usi line ke agle station tak ek **hop** hai.

Iske alawa `m` one-way walkways hain. Har walkway ek station se kisi doosre station tak ka hop hai, same line par ya alag line par. Lines ke saare hops aur saare walkways ek doosre se alag hain. Agar tum ek station chhod do, to koi raasta tumhe wahan wapas nahi laata.

Chhape hue map par har hop ka ek arrow hai, aur map bahut bhara hua hai. Office lines ke ya walkways ke arrows hatana chahta hai. Har do stations `x` aur `y` ke liye ye sach rehna chahiye: agar pehle arrows par chal kar `x` se `y` ja sakte the, to naye map par bhi ja sako.

**Zyada se zyada kitne arrows hataye ja sakte hain, ye nikaalo.**

Function `spareHops(n, lines, walkways)` likho (Python aur C me: `spare_hops`) jo ye number lautaye.
