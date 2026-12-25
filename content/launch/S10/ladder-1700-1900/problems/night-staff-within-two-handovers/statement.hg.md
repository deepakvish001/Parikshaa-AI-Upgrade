`n` control towers hain. Tower `i` apne planes tower `nxt[i]` ko saunpta hai (wo khud bhi ho sakta hai).

Raat me sirf kuch towers par staff hota hai. Tower `i` par staff rakhne ka kharch `cost[i]` hai. Tower **safe** hai agar usse do hand-overs ke andar koi staff wala tower ho: khud wo tower, `nxt[i]`, ya `nxt[nxt[i]]` par staff ho.

**Towers aise chuno ki har tower safe ho aur total kharch kam se kam ho. Wo kharch print karo.**

Function `cheapestStaff(n, nxt, cost)` likho (Python aur C me: `cheapest_staff`) jo sabse kam total kharch lautaye.
