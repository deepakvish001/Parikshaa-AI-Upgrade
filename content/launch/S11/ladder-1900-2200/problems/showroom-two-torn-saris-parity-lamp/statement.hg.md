Ek showroom ki rack par `n` saris hain, number `1` se `n`. Inme se **theek do** phati hui hain. Ek checking machine sari numbers ki list leti hai aur lamp jalati hai agar list me phati saris **odd ginti** me hon, yaani do me se theek ek.

Ise `ask(list)` se chalao: list me theek ek phati sari ho to `1` milta hai, warna `0`. List ka har number `1` se `n` tak ho aur ek hi baar aaye.

**Dono phati saris dhoondo** zyada se zyada `2·B − 1` calls me, jahan `B`, `n − 1` ke binary digits ki ginti hai. Jaise `n = 8` par 5 calls aur `n = 100000` par 33 calls milte hain.

Function `findTorn(n)` likho (Python aur C me: `find_torn`) jo dono number lautaye, chhota pehle. C me `ask(list, count)` list ki length bhi leta hai, aur dono number do pointers me likhne hain.
