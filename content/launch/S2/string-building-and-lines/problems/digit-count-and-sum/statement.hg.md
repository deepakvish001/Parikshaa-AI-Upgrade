Tumhe `t` numbers milte hain. Har ek `0` se `10^18` tak ka whole number hai. **Har number ke digits ki ginti, phir space, phir digits ka sum print karo.**

Jaise, `2026` me `4` digits hain aur unka jod `2 + 0 + 2 + 6 = 10` hai, to line `4 10` hai. Number `0` ek digit se likha jaata hai, to uski line `1 0` hai.

Function `digitInfo(n)` likho. Ise number milta hai aur ye jawab ki line ek string ki tarah lautata hai. Iske aas-paas ka program numbers padhta hai aur tumhara function jo lautata hai wo print karta hai.

Aasan tareeka: number ko C++ me `to_string(n)` se ya Java me `String.valueOf(n)` se text banao. Text ki lambai digits ki ginti hai, aur har character ek digit hai. Numbers `int` me nahi aate, isliye wo 64-bit numbers ki tarah padhe jaate hain.
