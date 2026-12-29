`n` nukkad aur `m` one-way streets wale town me har nukkad ki steady bheed lautao.

`walkers` log din bhar chalte hain. Har minute har insaan:

- `stay` probability se apne nukkad se nikalne wali kisi street par **aage chalta hai**; width `w` wali street width 1 wali se `w` guna zyada chuni jaati hai;
- warna **bus leta hai**, jo use nukkad `i` par $b_i$ probability se utaarti hai, yaani `bus[i]` ko `bus` ke jod se divide karke.

Nukkad se koi street na nikalti ho to wo hamesha bus leta hai.

Lambe time me expected bheed badalna band ho jaati hai. $c_i$ nukkad $i$ ki bheed aur $p_{ji}$ nukkad $j$ se chalne wale ke $i$ jaane ki probability ho to:

$$c_i = \text{stay} \cdot \sum_{j} p_{ji} \, c_j + \text{onbus} \cdot b_i$$

Jis nukkad $j$ se koi street nahi nikalti uske liye $p_{ji}$ 0 hai, aur $\text{onbus}$ ek minute me bus lene wale logon ki ginti hai. Saari bheed ka jod `walkers` hai.

**`crowd_at_corners(n, start, end, width, bus, stay, walkers)` likho.** Street `s` `start[s]` se `end[s]` tak `width[s]` width ke saath jaati hai (lambai `m` ke integer arrays). `bus` lambai `n` ka float array hai.

**`n` bheed values ka float array return karo.**

- Do streets same do nukkad jod sakti hain, aur street apne hi nukkad par laut sakti hai; dono aam street jaise gine jaate hain.
- `m` 0 ho sakta hai.
- `n = 10000` par `n` by `n` table 800 MB leti hai.
