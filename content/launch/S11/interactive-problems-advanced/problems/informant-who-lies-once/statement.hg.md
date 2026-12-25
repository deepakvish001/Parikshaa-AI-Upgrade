Ek vault ka code `x`, `1` se `n` me se ek hai. Ek informant ise jaanta hai. `ask(m)` poochta hai "kya code zyada se zyada `m` hai?" aur true ya false deta hai.

Informant ek vault me **zyada se zyada ek baar galat jawab** de sakta hai, ya kabhi nahi. Kab dega ye wo chunta hai, aur tumhare poochhte waqt code bhi tay kar sakta hai, bas uske ek ko chhod saare jawab us code ke liye sahi hon. Wahi sawaal dobara poochhna allowed hai; wo naya sawaal ginta hai, aur ek jhooth us par bhi ho sakta hai.

**Code dhundo.** Aakhir me tumhari value hi akela possible code honi chahiye: koi doosra code aisa na ho jiske liye zyada se zyada ek jawab galat ho. Ek vault ke liye tum `ask` ko zyada se zyada `26` baar bula sakte ho; ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai.

Function `findCode(n)` likho (Python aur C me: `find_code`). Judge ise `t` vaults me se har ek ke liye ek baar chalata hai.
