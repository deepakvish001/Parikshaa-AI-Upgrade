`n` saris number `1` se `n` hain, aur inme se **theek do** phati hui hain. **Dono phati saris dhoondo.**

- Tum `ask(list)` use karte ho: list me phati saris **odd ginti** me hon, yaani do me se theek ek, to `1` milta hai, warna `0`.
- List ka har number `1` se `n` tak ho aur ek hi baar aaye.
- Zyada se zyada `2·B − 1` calls kar sakte ho, jahan `B`, `n − 1` ke binary digits ki ginti hai. Jaise `n = 8` par 5 calls aur `n = 100000` par 33 calls milte hain.

Function `findTorn(n)` likho (Python aur C me: `find_torn`) jo dono number lautaye, chhota pehle. C me `ask(list, count)` list ki length bhi leta hai, aur dono number do pointers me likhne hain.
