**`1` se `n` tak ka chhupa poora number `x` zyada se zyada `q` sawaalon me dhoondho, jab har jawab der se aata hai.** Tum pooch sakte ho: "Kya `x` zyada se zyada `m` hai?" Par **har jawab tab aata hai jab tum `d` aur sawaal pooch chuke ho.**

Yaani sawaal number `k` ke saath tum sawaal `k - d` ka jawab sunte ho. Pehle `d` sawaalon par kuch nahi milta. Aakhri sawaal ke baad bhi kuch nahi: purana jawab chahiye to aur sawaal poochne honge, aur wo bhi gine jaate hain.

Yahan `q` wo sabse chhoti limit hai jo best tareeke se poochne par har `x` ke liye kaafi hai.

Zaroori nahi ki judge `x` shuru me tay kare, aur use tumhare ruke sawaal pata hain. Par `1` se `n` me koi number hamesha diye gaye **saare** jawabon par fit hota hai. Tum tabhi sahi ho jab tumhara number **akela** ho jo tumhare sune saare jawabon par fit hai.

`findNumber(n, d, q)` likho (Python aur C me: `find_number`) jo `x` lautaye. Starter ka `ask(m)` call karo:

- `1 ≤ m ≤ n`. Ye `d` calls pehle poochhe sawaal ka jawab lautata hai: haan `1`, na `0`. Pehli `d` calls me `-1`.
- `q` se zyada calls par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me judge ka data hai. Tumhare function ko use nahi padhna hai.
