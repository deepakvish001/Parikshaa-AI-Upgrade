School ke Diwali mela me ground ko square tiles ke grid ki tarah mark kiya gaya hai. Kuch tiles par stall hai (`#`), aur wahan chal nahi sakte. Kabir tile `S` se andar aata hai aur use gate tile `E` se bahar jaana hai. Use mela bahut pasand hai, to wo chahta hai ki uski walk jitni ho sake utni lambi ho.

Ek step me Kabir bagal ki tile par jaata hai: neeche, left, right ya upar. Wo kabhi ek tile par do baar nahi jaata. `E` tak pahunchte hi uski walk khatam ho jaati hai. Walk ki **length** us par tiles ki ginti hai, `S` aur `E` ko milakar. Jis walk me `E` `S` ke theek bagal wali tile hai, uski length `2` hai.

**`S` se `E` tak ki sabse lambi walk ki length print karo. Agar `E` tak pahunchna mumkin hi nahi, to `-1` print karo.**

Ek recursive function `walk(p, length)` likho:

- ab tak ki walk me `length` tiles hain, wo tile `p` par khatam hoti hai, aur us par har tile used mark hai;
- agar `p` `E` hai, to ye best length update karta hai aur return karta hai;
- warna ye flood fill se ginta hai ki `p` se abhi bhi kitni free tiles tak pahuncha ja sakta hai; agar unme `E` nahi, ya agar `length` plus wo ginti ab tak mili best length se zyada nahi, to ye turant ruk jaata hai;
- warna ye free tiles ki taraf chaaron moves try karta hai: mark, `walk` call, unmark.

Tile `p` ko jaise chaho store karo: pair `(r, c)` ki tarah ya ek number ki tarah. Zyada se zyada `36` tiles khuli hain (`.` tiles, `S` aur `E` milakar), to recursion zyada se zyada `36` calls gehri hai.
