Mele me ek jaadugar `1` se `n` tak ka ek poora number `x` sochta hai. Tum usse pooch sakte ho: "Kya `x` zyada se zyada `m` hai?" Par wo slow hai. **Wo har sawaal ka jawab tab deta hai jab tum `d` aur sawaal pooch chuke ho.**

Yaani jab tum sawaal number `k` poochte ho, to sawaal number `k - d` ka jawab sunte ho. Pehle `d` sawaalon par kuch nahi sunai deta. Aakhri sawaal ke baad bhi kuch nahi milta: koi purana jawab chahiye to aur sawaal poochne honge, aur wo bhi gine jaate hain.

**Zyada se zyada `q` sawaalon me `x` dhoondho.** Yahan `q` wo sabse chhoti limit hai jo sabse achhe tareeke se poochne par har `x` ke liye kaafi hai.

Jaadugar thodi cheating kar sakta hai. Zaroori nahi ki wo `x` shuru me hi tay kare, aur use tumhare ruke hue sawaal pata hain. Par har waqt `1` se `n` me koi number hona chahiye jo uske diye **saare** jawabon par fit ho. Tum tabhi sahi ho jab tumhara number **akela** ho jo tumhare sune hue saare jawabon par fit hota hai.

Function `findNumber(n, d, q)` likho (Python aur C me: `find_number`) jo `x` lautaye. Iske andar `ask(m)` call karo, jo starter me diya hai:

- `1 ≤ m ≤ n`. Ye poochta hai "kya `x` zyada se zyada `m` hai?" aur us sawaal ka jawab lautata hai jo `d` calls pehle poocha tha: haan ke liye `1`, na ke liye `0`. Pehli `d` calls me ye `-1` lautata hai.
- `q` se zyada baar call karne par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me wo hai jo jaadugar ko chahiye. Tumhare function ko use nahi padhna hai.
